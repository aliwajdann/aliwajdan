import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [{ source: "/velano", destination: "/zellm", permanent: true }];
  },
};

export default nextConfig;
