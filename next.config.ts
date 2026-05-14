import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Prevent Turbopack from inferring a parent workspace root when multiple lockfiles exist.
  turbopack: {
    root: process.cwd(),
  },
  // Keep Next output local to this repo to avoid cross-workspace cache/path issues.
  distDir: ".next-local",
};

export default nextConfig;
