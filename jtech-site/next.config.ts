import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Self-contained .next/standalone build for the Docker image (same setup
  // as oracle-nextjs). See Dockerfile.
  output: "standalone",

  // App icons in public/apps are already small, so skip the image optimizer.
  images: { unoptimized: true },
};

export default nextConfig;
