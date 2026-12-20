import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export", // plain static files in /out, served by Cloudflare Pages
  // Empty on the real domain; "/native-nomad-lab" for the GitHub Pages preview (see .github/workflows/pages.yml)
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || undefined,
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: { root: process.cwd() },
};

export default nextConfig;
