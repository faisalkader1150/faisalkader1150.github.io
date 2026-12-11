import type { NextConfig } from "next";

// configure-pages supplies an empty path for username.github.io and /repo for a project site.
const basePath = (process.env.PAGES_BASE_PATH ?? "").replace(/\/$/, "");
const config: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  poweredByHeader: false,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};
export default config;
