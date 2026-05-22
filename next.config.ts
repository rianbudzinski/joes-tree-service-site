import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: false,
  },
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      { source: "/services", destination: "/tree-removal", permanent: true },
      { source: "/services/tree-removal", destination: "/tree-removal", permanent: true },
      { source: "/services/tree-trimming", destination: "/tree-trimming", permanent: true },
      { source: "/services/:slug", destination: "/tree-removal", permanent: true },
      { source: "/service-areas", destination: "/tree-service-company-plant-city", permanent: true },
      { source: "/service-areas/plant-city", destination: "/tree-service-company-plant-city", permanent: true },
      { source: "/service-areas/brandon", destination: "/tree-service-tree-removal-brandon", permanent: true },
      { source: "/service-areas/lakeland", destination: "/tree-service-tree-removal-lakeland-fl", permanent: true },
      { source: "/service-areas/:slug", destination: "/tree-service-company-plant-city", permanent: true },
      { source: "/about", destination: "/", permanent: true },
      { source: "/gallery", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
