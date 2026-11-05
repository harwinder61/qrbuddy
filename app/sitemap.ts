import type { MetadataRoute } from "next";
import { modules, useCases } from "@/lib/data";
import { SITE_URL } from "@/lib/site";

const staticPaths = [
  "",
  "/qrbuddy",
  "/hospital-operations",
  "/operational-excellence",
  "/about-us",
  "/contact",
  "/faq",
  "/privacy-policy",
  "/terms-conditions",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    ...staticPaths.map((p) => ({ url: `${SITE_URL}${p}`, lastModified })),
    ...modules.map((m) => ({ url: `${SITE_URL}/modules/${m.slug}`, lastModified })),
    ...useCases.map((u) => ({ url: `${SITE_URL}/use-cases/${u.slug}`, lastModified })),
  ];
}
