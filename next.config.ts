import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Legacy URLs removed from the lesson catalog still circulate in Google's
  // index; 308 keeps any accumulated link equity flowing.
  async redirects() {
    return [
      { source: "/lekcje/demo", destination: "/lekcje", permanent: true },
    ];
  },
  // Self-hosting: emits .next/standalone with a minimal server.js (Dockerfile
  // runner stage copies it; public/ and .next/static are copied alongside).
  output: "standalone",
  cacheComponents: true,
  partialPrefetching: true,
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
