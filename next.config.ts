import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Every page is static. "/" picks a language from the browser's preference.
  async redirects() {
    return [
      // Abdelrahman's static site is copied to /abdelrahman by "prebuild".
      // The second Vercel project opens straight on it.
      {
        source: "/",
        has: [{ type: "host", value: "abdo-portfolio-dn77.*" }],
        destination: "/abdelrahman/index.html",
        permanent: false,
      },
      { source: "/abdelrahman", destination: "/abdelrahman/index.html", permanent: false },
      {
        source: "/",
        has: [{ type: "header", key: "accept-language", value: "ar.*" }],
        destination: "/ar",
        permanent: false,
      },
      { source: "/", destination: "/en", permanent: false },
    ];
  },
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
