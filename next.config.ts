import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Allow opening the dev server from other devices on the local network
  allowedDevOrigins: ["192.168.*.*"],
};

export default nextConfig;
