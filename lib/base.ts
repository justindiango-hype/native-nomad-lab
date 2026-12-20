// The folder the site is served from: empty on its own domain, "/native-nomad-lab" on the
// GitHub Pages preview. Every root path in a link, image or fetch goes through withBase.
export const BASE_PATH = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "");
export const withBase = (path: string) => `${BASE_PATH}${path}`;
