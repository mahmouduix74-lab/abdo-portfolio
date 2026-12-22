import type { NextConfig } from "next";

const config: NextConfig = {
  experimental: { globalNotFound: true },
  async redirects() {
    return [{ source: "/", destination: "/ar", permanent: false }];
  },
};

export default config;
