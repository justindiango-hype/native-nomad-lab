// Cloudflare Pages Function: GET /
// Sends visitors to /ar/ or /en/ on the server (no JavaScript, no flash), using Accept-Language.
// This is the address that goes in the Instagram bio.

export function pickLocale(acceptLanguage: string | null): "ar" | "en" {
  if (!acceptLanguage) return "en";
  const best = acceptLanguage
    .split(",")
    .map((part) => {
      const [tag, ...params] = part.trim().split(";");
      const q = params.map((p) => p.trim()).find((p) => p.startsWith("q="));
      return { tag: tag.toLowerCase(), q: q ? Number(q.slice(2)) : 1 };
    })
    .filter((x) => x.tag && !Number.isNaN(x.q) && x.q > 0)
    .sort((a, b) => b.q - a.q)[0];
  return best && (best.tag === "ar" || best.tag.startsWith("ar-")) ? "ar" : "en";
}

export const onRequestGet = ({ request }: { request: Request }) => {
  const to = new URL(`/${pickLocale(request.headers.get("accept-language"))}/`, request.url);
  return new Response(null, { status: 302, headers: { location: to.toString(), vary: "Accept-Language", "cache-control": "no-store" } });
};
