// Cloudflare Pages Function: POST /api/join
//
// Receives the early-access sign-up and the enquiry form, validates it, stores it in Supabase
// and (optionally) emails connect@nativenomadlab.com through Resend.
//
// Secrets live in the Cloudflare dashboard (Pages > Settings > Variables), never in the browser:
//   SUPABASE_URL, SUPABASE_SERVICE_KEY   (required)
//   RESEND_API_KEY, NOTIFY_TO, NOTIFY_FROM (optional email alert)

interface Env {
  SUPABASE_URL?: string;
  SUPABASE_SERVICE_KEY?: string;
  RESEND_API_KEY?: string;
  NOTIFY_TO?: string;
  NOTIFY_FROM?: string;
}

type Ctx = { request: Request; env: Env };

const INTERESTS = ["courses", "lab", "shop", "community", "services", "calendar", "field"];
const TOPICS = ["compounding", "bespoke", "private", "other"];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX_BODY = 8_000;

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });

const clean = (v: unknown, max: number) =>
  typeof v === "string" ? v.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "").trim().slice(0, max) : "";

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function handle({ request, env }: Ctx, fetchImpl: typeof fetch = fetch): Promise<Response> {
  if (request.method !== "POST") return json({ ok: false, error: "method_not_allowed" }, 405);

  const ct = request.headers.get("content-type") ?? "";
  if (!ct.includes("application/json")) return json({ ok: false, error: "bad_request" }, 400);

  // Only accept submissions from our own pages
  const origin = request.headers.get("origin");
  if (origin) {
    const host = new URL(request.url).host;
    try {
      if (new URL(origin).host !== host) return json({ ok: false, error: "forbidden" }, 403);
    } catch {
      return json({ ok: false, error: "forbidden" }, 403);
    }
  }

  const raw = await request.text();
  if (raw.length > MAX_BODY) return json({ ok: false, error: "too_large" }, 413);

  let b: Record<string, unknown>;
  try {
    b = JSON.parse(raw);
  } catch {
    return json({ ok: false, error: "bad_request" }, 400);
  }

  // Honeypot: bots fill the hidden field. Pretend it worked, store nothing.
  if (typeof b.company === "string" && b.company.trim() !== "") return json({ ok: true });

  const kind = b.kind === "enquiry" ? "enquiry" : b.kind === "join" ? "join" : null;
  const name = clean(b.name, 120);
  const email = clean(b.email, 200).toLowerCase();
  const phone = clean(b.phone, 40);
  const message = clean(b.message, 3000);
  const lang = b.lang === "ar" ? "ar" : "en";
  const pageLang = b.pageLang === "ar" ? "ar" : "en";
  const topic = kind === "enquiry" && TOPICS.includes(String(b.topic)) ? String(b.topic) : null;
  const interests = Array.isArray(b.interests)
    ? Array.from(new Set(b.interests.map(String).filter((i) => INTERESTS.includes(i))))
    : [];

  if (!kind || name.length < 2 || !EMAIL_RE.test(email)) return json({ ok: false, error: "invalid" }, 400);
  if (kind === "enquiry" && message.length < 10) return json({ ok: false, error: "invalid" }, 400);

  if (!env.SUPABASE_URL || !env.SUPABASE_SERVICE_KEY) return json({ ok: false, error: "not_configured" }, 503);

  const row = {
    kind,
    name,
    email,
    phone: phone || null,
    topic,
    message: message || null,
    interests,
    lang,
    page_lang: pageLang,
    user_agent: clean(request.headers.get("user-agent"), 300) || null,
  };

  const res = await fetchImpl(`${env.SUPABASE_URL.replace(/\/$/, "")}/rest/v1/submissions`, {
    method: "POST",
    headers: {
      apikey: env.SUPABASE_SERVICE_KEY,
      authorization: `Bearer ${env.SUPABASE_SERVICE_KEY}`,
      "content-type": "application/json",
      prefer: "return=minimal",
    },
    body: JSON.stringify(row),
  });
  if (!res.ok) return json({ ok: false, error: "storage_failed" }, 502);

  // Optional email alert. A failure here must not fail the visitor's submission.
  if (env.RESEND_API_KEY && env.NOTIFY_TO && env.NOTIFY_FROM) {
    const subject = kind === "join" ? `New early-access sign-up: ${name}` : `New enquiry: ${name}`;
    const lines = [
      `<p><strong>${esc(name)}</strong> &lt;${esc(email)}&gt;${phone ? ` &middot; ${esc(phone)}` : ""}</p>`,
      topic ? `<p>Topic: ${esc(topic)}</p>` : "",
      interests.length ? `<p>Interests: ${esc(interests.join(", "))}</p>` : "",
      message ? `<p>${esc(message).replace(/\n/g, "<br>")}</p>` : "",
      `<p>Language: ${lang}</p>`,
    ].join("");
    try {
      await fetchImpl("https://api.resend.com/emails", {
        method: "POST",
        headers: { authorization: `Bearer ${env.RESEND_API_KEY}`, "content-type": "application/json" },
        body: JSON.stringify({ from: env.NOTIFY_FROM, to: [env.NOTIFY_TO], reply_to: email, subject, html: lines }),
      });
    } catch {
      /* ignore */
    }
  }

  return json({ ok: true });
}

export const onRequest = (ctx: Ctx) => handle(ctx);
