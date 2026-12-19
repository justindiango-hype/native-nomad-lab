// Tiny, privacy-friendly event helper. Does nothing unless GA is configured.
type Gtag = (...args: unknown[]) => void;

export function track(event: string, params: Record<string, string | number | boolean> = {}) {
  if (typeof window === "undefined") return;
  const gtag = (window as unknown as { gtag?: Gtag }).gtag;
  if (gtag) gtag("event", event, params);
}
