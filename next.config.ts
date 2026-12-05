import type { NextConfig } from "next";

const staticExport = process.env.NEXT_STATIC_EXPORT === "1";
const basePath = staticExport ? "/porto/adiindwn-coffee" : "";

const nextConfig: NextConfig = {
  /* config options here */
  output: staticExport ? "export" : undefined,
  trailingSlash: staticExport,
  basePath: basePath || undefined,
  images: staticExport ? { unoptimized: true } : undefined,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  cacheComponents: !staticExport,
  partialPrefetching: !staticExport,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
