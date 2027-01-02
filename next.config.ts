import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Hide the Next.js development indicator (the floating N badge).
  devIndicators: false,
  // Let browsers keep images and menu PDFs instead of downloading them on every visit.
  async headers() {
    const cache = [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }];
    return [
      { source: "/images/:path*", headers: cache },
      { source: "/menus/:path*", headers: cache },
    ];
  },
};

export default nextConfig;
