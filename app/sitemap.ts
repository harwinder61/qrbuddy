import type { MetadataRoute } from "next";
import { modules, useCases } from "@/lib/data";
import { posts } from "@/lib/posts";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticPaths = [
    "",
    "/qrbuddy",
    "/hospital-operations",
    "/operational-excellence",
    "/about-us",
    "/faq",
    "/contact",
    "/privacy-policy",
    "/terms-conditions",
  ];

  return [
    ...staticPaths.map((p) => ({ url: `${SITE_URL}${p}`, lastModified: now })),
    ...(posts.length ? [{ url: `${SITE_URL}/blog`, lastModified: now }] : []),
    ...posts.map((p) => ({
      url: `${SITE_URL}/blog/${p.slug}`,
      lastModified: new Date(p.updated ?? p.date),
    })),
    ...modules.map((m) => ({ url: `${SITE_URL}/modules/${m.slug}`, lastModified: now })),
    ...useCases.map((u) => ({ url: `${SITE_URL}/use-cases/${u.slug}`, lastModified: now })),
  ];
}
