import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  trailingSlash: true,
  experimental: {
    // Server Actions are enabled by default in Next.js 15
  },
  // Optimize package imports for faster builds
  serverExternalPackages: ["prisma", "better-auth"],
  images: {
    // Allow Cloudinary and other image sources
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/**",
      },
    ],
  },
  // Disable powered-by header for security
  poweredByHeader: false,
  // Generate trailing slash URLs for consistency with sitemap
  async redirects() {
    return [];
  },
};

export default nextConfig;
