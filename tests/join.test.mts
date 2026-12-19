import test from "node:test";
import assert from "node:assert/strict";
import { handle } from "../functions/api/join.ts";

const env = { SUPABASE_URL: "https://x.supabase.co", SUPABASE_SERVICE_KEY: "svc" };
const URL_ = "https://nativenomadlab.com/api/join";

function req(body: unknown, init: { method?: string; origin?: string | null; ct?: string } = {}) {
  const headers: Record<string, string> = { "content-type": init.ct ?? "application/json", "user-agent": "test" };
  if (init.origin !== null) headers.origin = init.origin ?? "https://nativenomadlab.com";
  return new Request(URL_, { method: init.method ?? "POST", headers, body: typeof body === "string" ? body : JSON.stringify(body) });
}
function recorder(status = 201) {
  const calls: { url: string; init: RequestInit }[] = [];
  const f = (async (url: string, init: RequestInit) => {
    calls.push({ url, init });
    return new Response(null, { status });
  }) as unknown as typeof fetch;
  return { calls, f };
}
const good = { kind: "join", name: "Mouza", email: "Mouza@Example.com", interests: ["courses", "lab", "evil"], lang: "ar", pageLang: "en", company: "" };

test("valid sign-up is stored, email lower-cased, interests whitelisted", async () => {
  const r = recorder();
  const res = await handle({ request: req(good), env }, r.f);
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { ok: true });
  assert.equal(r.calls.length, 1);
  assert.equal(r.calls[0].url, "https://x.supabase.co/rest/v1/submissions");
  const row = JSON.parse(String(r.calls[0].init.body));
  assert.equal(row.email, "mouza@example.com");
  assert.deepEqual(row.interests, ["courses", "lab"]);
  assert.equal(row.lang, "ar");
  assert.equal(row.kind, "join");
});

test("honeypot filled: pretends success, stores nothing", async () => {
  const r = recorder();
  const res = await handle({ request: req({ ...good, company: "Acme" }), env }, r.f);
  assert.equal(res.status, 200);
  assert.equal(r.calls.length, 0);
});

test("invalid email rejected", async () => {
  const r = recorder();
  const res = await handle({ request: req({ ...good, email: "nope" }), env }, r.f);
  assert.equal(res.status, 400);
  assert.equal(r.calls.length, 0);
});

test("short name rejected", async () => {
  const res = await handle({ request: req({ ...good, name: "M" }), env }, recorder().f);
  assert.equal(res.status, 400);
});

test("enquiry needs a real message", async () => {
  const r = recorder();
  const short = await handle({ request: req({ ...good, kind: "enquiry", topic: "bespoke", message: "hi" }), env }, r.f);
  assert.equal(short.status, 400);
  const ok = await handle({ request: req({ ...good, kind: "enquiry", topic: "bespoke", message: "I would like a bespoke scent." }), env }, r.f);
  assert.equal(ok.status, 200);
  const row = JSON.parse(String(r.calls[0].init.body));
  assert.equal(row.topic, "bespoke");
  assert.equal(row.kind, "enquiry");
});

test("unknown topic is dropped, not stored", async () => {
  const r = recorder();
  await handle({ request: req({ ...good, kind: "enquiry", topic: "drop table", message: "A real enquiry here." }), env }, r.f);
  assert.equal(JSON.parse(String(r.calls[0].init.body)).topic, null);
});

test("missing configuration returns 503 and stores nothing", async () => {
  const r = recorder();
  const res = await handle({ request: req(good), env: {} }, r.f);
  assert.equal(res.status, 503);
  assert.equal(r.calls.length, 0);
});

test("wrong method, content type, bad JSON, other origin, oversize", async () => {
  const f = recorder().f;
  assert.equal((await handle({ request: new Request(URL_, { method: "GET" }), env }, f)).status, 405);
  assert.equal((await handle({ request: req("x", { ct: "text/plain" }), env }, f)).status, 400);
  assert.equal((await handle({ request: req("{not json"), env }, f)).status, 400);
  assert.equal((await handle({ request: req(good, { origin: "https://evil.example" }), env }, f)).status, 403);
  assert.equal((await handle({ request: req({ ...good, message: "x".repeat(9000) }), env }, f)).status, 413);
});

test("database failure surfaces as 502 (the form then shows the email fallback)", async () => {
  const res = await handle({ request: req(good), env }, recorder(500).f);
  assert.equal(res.status, 502);
});

test("email alert is sent when configured; its failure never fails the visitor", async () => {
  const r = recorder();
  const full = { ...env, RESEND_API_KEY: "re", NOTIFY_TO: "connect@nativenomadlab.com", NOTIFY_FROM: "NNL <hello@nativenomadlab.com>" };
  const res = await handle({ request: req({ ...good, name: "<b>Mouza</b>" }), env: full }, r.f);
  assert.equal(res.status, 200);
  assert.equal(r.calls.length, 2);
  assert.equal(r.calls[1].url, "https://api.resend.com/emails");
  assert.ok(!String(JSON.parse(String(r.calls[1].init.body)).html).includes("<b>"), "html is escaped");

  let n = 0;
  const flaky = (async () => {
    if (n++ === 0) return new Response(null, { status: 201 });
    throw new Error("network");
  }) as unknown as typeof fetch;
  assert.equal((await handle({ request: req(good), env: full }, flaky)).status, 200);
});
