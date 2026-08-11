import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/webp"],
    deviceSizes: [360, 430, 768, 1024, 1280, 1440, 1920],
  },
  experimental: {
    optimizeCss: false,
  },
};

export default nextConfig;
