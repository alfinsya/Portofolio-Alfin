import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  devIndicators: false,
  images: {
    localPatterns: [
      { pathname: "/_next/static/media/**", search: "" },
      { pathname: "/images/**", search: "" },
      // Locally supplied project images use a version query after replacement.
      { pathname: "/images/projects/**" },
    ],
  },
};

export default nextConfig;
