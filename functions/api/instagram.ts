// Cloudflare Pages Function: GET /api/instagram
//
// Returns the latest posts from @nativenomad.lab so the homepage feed updates by itself.
// It uses the official Instagram API (Instagram Login), which needs a long-lived access token
// from Mouza's own Instagram professional account. The token lives in the Cloudflare dashboard
// (Pages > Settings > Variables) as INSTAGRAM_TOKEN and is renewed by Instagram for 60 days at a time.
//
// Without a token it answers 501, and the page keeps showing the photos saved in /img/ig/.

interface Env {
  INSTAGRAM_TOKEN?: string;
}

type Ctx = { request: Request; env: Env };

type Media = {
  id: string;
  media_type: "IMAGE" | "VIDEO" | "CAROUSEL_ALBUM";
  media_url?: string;
  thumbnail_url?: string;
  permalink: string;
  caption?: string;
};

const LIMIT = 6;

const json = (body: unknown, status = 200, cache = "no-store") =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": cache },
  });

export async function handle({ env }: Ctx, fetchImpl: typeof fetch = fetch): Promise<Response> {
  if (!env.INSTAGRAM_TOKEN) return json({ ok: false, error: "not_configured" }, 501);

  const url = new URL("https://graph.instagram.com/me/media");
  url.searchParams.set("fields", "id,media_type,media_url,thumbnail_url,permalink,caption");
  url.searchParams.set("limit", String(LIMIT));
  url.searchParams.set("access_token", env.INSTAGRAM_TOKEN);

  try {
    const res = await fetchImpl(url.toString(), { headers: { accept: "application/json" } });
    if (!res.ok) return json({ ok: false, error: "upstream" }, 502);
    const body = (await res.json()) as { data?: Media[] };
    const posts = (body.data ?? [])
      .map((m) => ({
        id: m.id,
        src: m.media_type === "VIDEO" ? m.thumbnail_url : m.media_url,
        href: m.permalink,
        alt: (m.caption ?? "").split("\n")[0].slice(0, 120),
      }))
      .filter((p) => p.src && p.href.startsWith("https://www.instagram.com/"))
      .slice(0, LIMIT);
    // Instagram's image links expire after a while, so the answer is cached for an hour only
    return json({ ok: true, posts }, 200, "public, max-age=3600");
  } catch {
    return json({ ok: false, error: "upstream" }, 502);
  }
}

export const onRequestGet = (ctx: Ctx) => handle(ctx);
