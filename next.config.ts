import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Prevent Turbopack from inferring a parent workspace root when multiple lockfiles exist.
  turbopack: {
    root: process.cwd(),
  },
};

export default nextConfig;
