import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    domains: ["via.placeholder.com", "localhost"],
  },
  typescript: {
    ignoreBuildErrors: false,
  },
  /* config options here */
};

export default nextConfig;
