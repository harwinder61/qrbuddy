import type { NextConfig } from "next";

// Nav links that used to point at pages that don't exist yet.
// Send them to the closest real page instead of a 404.
const redirects = [
  ["/solutions/service-operations", "/modules/helpdesk"],
  ["/solutions/facility-management", "/use-cases/facility-management"],
  ["/solutions/compliance", "/modules/compliance-management"],
  ["/industries", "/#use-cases"],
  ["/industries/healthcare", "/hospital-operations"],
  ["/industries/hospitality", "/use-cases/hospitality-operations"],
  ["/industries/manufacturing", "/use-cases/manufacturing-operations"],
  ["/industries/facilities-management", "/use-cases/facility-management"],
  ["/industries/corporate", "/use-cases/enterprise-operations"],
  ["/industries/education", "/#use-cases"],
  ["/industries/real-estate", "/#use-cases"],
  ["/industries/retail", "/#use-cases"],
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  async redirects() {
    return redirects.map(([source, destination]) => ({
      source,
      destination,
      permanent: false,
    }));
  },
};

export default nextConfig;
