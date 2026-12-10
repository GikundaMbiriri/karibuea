import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Works with Netlify Image CDN via the OpenNext adapter
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
