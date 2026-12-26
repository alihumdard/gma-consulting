import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Images uploaded through the admin are served by Laravel's public storage.
    remotePatterns: [
      { protocol: "http", hostname: "localhost", port: "8020", pathname: "/storage/**" },
      { protocol: "https", hostname: "api.gmaconsulting.com", pathname: "/storage/**" },
    ],
  },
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
