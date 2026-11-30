
import type { MetadataRoute } from "next";
import { modules, useCases } from "@/lib/data";
import { industries } from "@/lib/industries";

const SITE_URL = "https://resources.qrbuddy.in";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/about-us`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/#modules`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/industries`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/contact`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/resources/hospital-operations`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];

  const modulePages: MetadataRoute.Sitemap = modules.map((module) => ({
    url: `${SITE_URL}/modules/${module.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const useCasePages: MetadataRoute.Sitemap = useCases.map((useCase) => ({
    url: `${SITE_URL}/use-cases/${useCase.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const industryPages: MetadataRoute.Sitemap = industries.map((industry) => ({
    url: `${SITE_URL}/industries/${industry.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [
    ...staticPages,
    ...modulePages,
    ...useCasePages,
    ...industryPages,
  ];
}
