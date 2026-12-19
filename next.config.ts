import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export", // plain static files in /out, served by Cloudflare Pages
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: { root: process.cwd() },
};

export default nextConfig;
