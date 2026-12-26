import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  agentRules: false,
  devIndicators: false,
  experimental: { agentUpgrade: false },
  async redirects() {
    return [{ source: "/velano", destination: "/work/zellm", permanent: true }];
  },
};

export default nextConfig;
