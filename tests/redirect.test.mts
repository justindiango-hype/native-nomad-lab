import test from "node:test";
import assert from "node:assert/strict";
import { pickLocale, onRequestGet } from "../functions/index.ts";

test("picks Arabic only when it is the preferred language", () => {
  assert.equal(pickLocale(null), "en");
  assert.equal(pickLocale(""), "en");
  assert.equal(pickLocale("en-US,en;q=0.9"), "en");
  assert.equal(pickLocale("ar-AE,ar;q=0.9,en;q=0.8"), "ar");
  assert.equal(pickLocale("ar"), "ar");
  assert.equal(pickLocale("en-GB,en;q=0.9,ar;q=0.5"), "en");
  assert.equal(pickLocale("fr;q=0.9, ar;q=0.95, en;q=0.1"), "ar");
  assert.equal(pickLocale("ar;q=0, en"), "en");
  assert.equal(pickLocale("*"), "en");
});

test("redirects with 302 to the language home", () => {
  const res = onRequestGet({ request: new Request("https://nativenomadlab.com/", { headers: { "accept-language": "ar-AE,ar;q=0.9" } }) });
  assert.equal(res.status, 302);
  assert.equal(res.headers.get("location"), "https://nativenomadlab.com/ar/");
  const en = onRequestGet({ request: new Request("https://nativenomadlab.com/") });
  assert.equal(en.headers.get("location"), "https://nativenomadlab.com/en/");
});
