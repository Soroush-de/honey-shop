import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // بارگذاری تدریجی کامپوننت‌های server-side (Next.js 16+)
  cacheComponents: true,
  turbopack: {
    root: __dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
