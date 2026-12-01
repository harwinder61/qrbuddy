import type { NextConfig } from "next";

// A few links point at sections that are not separate pages. Send them to the
// closest real page or section instead of a 404. Temporary (307) on purpose, so
// search engines keep the original URL if real pages are added later.
const go = (source: string, destination: string) => ({
  source,
  destination,
  permanent: false,
});

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  async redirects() {
    return [
      go("/compliance", "/compliance-audit"),
      go("/modules", "/#modules"),
      go("/use-cases", "/#use-cases"),
    ];
  },
};

export default nextConfig;
