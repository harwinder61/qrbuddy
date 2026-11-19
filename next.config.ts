import type { NextConfig } from "next";

// The header/footer link to a few sections that don't have their own pages yet.
// Send them to the closest real page instead of a 404. Temporary (307) on purpose,
// so search engines keep the original URL if real pages are added later.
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
      go("/solutions/service-operations", "/modules/helpdesk"),
      go("/solutions/facility-management", "/use-cases/facility-management"),
      go("/solutions/compliance", "/modules/compliance-management"),
      go("/industries", "/#industries"),
      go("/industries/healthcare", "/hospital-operations"),
      go("/industries/hospitality", "/use-cases/hospitality-operations"),
      go("/industries/manufacturing", "/use-cases/manufacturing-operations"),
      go("/industries/facilities-management", "/use-cases/facility-management"),
      go("/industries/corporate", "/use-cases/enterprise-operations"),
      go("/industries/education", "/#industries"),
      go("/industries/real-estate", "/#industries"),
      go("/industries/retail", "/#industries"),
      go("/use-cases", "/#use-cases"),
    ];
  },
};

export default nextConfig;
