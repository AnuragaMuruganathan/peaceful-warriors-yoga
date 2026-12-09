import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Photos are pre-sized WebP files in public/img (see scripts/optimize-images.mjs),
  // so the Vercel Image Optimization service is not needed.
  images: { unoptimized: true },
  poweredByHeader: false,
  reactStrictMode: true,
};

export default nextConfig;
