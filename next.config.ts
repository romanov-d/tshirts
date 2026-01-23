import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "t.me" },
      { protocol: "https", hostname: "cdn4.cdn-telegram.org" },
      { protocol: "https", hostname: "cdn1.cdn-telegram.org" },
      { protocol: "https", hostname: "cdn5.cdn-telegram.org" },
    ],
  },
};

export default nextConfig;
