import type { MetadataRoute } from "next";
import { PEST_SERVICES } from "@/data/services";
import { PESTICIDE_CATEGORIES } from "@/data/pesticides";
import { PESTICIDE_MOLECULES } from "@/data/molecules";
import { INDUSTRY_SECTORS } from "@/data/industries";
import { SERVICE_LOCATIONS } from "@/data/locations";
import { SEO_GUIDES } from "@/data/guides";
import { absoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: absoluteUrl("/"), changeFrequency: "weekly", priority: 1.0 },
    { url: absoluteUrl("/services"), changeFrequency: "weekly", priority: 0.95 },
    { url: absoluteUrl("/pesticides"), changeFrequency: "weekly", priority: 0.95 },
    {
      url: absoluteUrl("/best-pesticides-in"),
      changeFrequency: "weekly",
      priority: 0.92,
    },
    { url: absoluteUrl("/training"), changeFrequency: "monthly", priority: 0.85 },
    { url: absoluteUrl("/locations"), changeFrequency: "weekly", priority: 0.9 },
    { url: absoluteUrl("/guides"), changeFrequency: "weekly", priority: 0.9 },
    { url: absoluteUrl("/pricing"), changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/about"), changeFrequency: "monthly", priority: 0.75 },
    { url: absoluteUrl("/contact"), changeFrequency: "monthly", priority: 0.8 },
    {
      url: absoluteUrl("/privacy-policy"),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    { url: absoluteUrl("/terms"), changeFrequency: "yearly", priority: 0.3 },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = PEST_SERVICES.map((s) => ({
    url: absoluteUrl(`/services/${s.slug}`),
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  const pesticideRoutes: MetadataRoute.Sitemap = PESTICIDE_CATEGORIES.map((p) => ({
    url: absoluteUrl(`/pesticides/${p.slug}`),
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  const moleculeRoutes: MetadataRoute.Sitemap = PESTICIDE_MOLECULES.map((m) => ({
    url: absoluteUrl(`/pesticides/molecule/${m.slug}`),
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  const industryRoutes: MetadataRoute.Sitemap = INDUSTRY_SECTORS.map((ind) => ({
    url: absoluteUrl(`/industries/${ind.slug}`),
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const locationRoutes: MetadataRoute.Sitemap = SERVICE_LOCATIONS.map((loc) => ({
    url: absoluteUrl(`/locations/${loc.slug}`),
    changeFrequency: "weekly",
    priority: loc.isHeadquarters ? 0.94 : loc.tier === "Metro / Major City" ? 0.88 : 0.84,
  }));

  const bestPesticidesByCityRoutes: MetadataRoute.Sitemap = SERVICE_LOCATIONS.map((loc) => ({
    url: absoluteUrl(`/best-pesticides-in/${loc.slug}`),
    changeFrequency: "weekly",
    priority: loc.isHeadquarters ? 0.94 : loc.tier === "Metro / Major City" ? 0.9 : 0.85,
  }));

  const guideRoutes: MetadataRoute.Sitemap = SEO_GUIDES.map((g) => ({
    url: absoluteUrl(`/guides/${g.slug}`),
    lastModified: new Date(g.updatedAt),
    changeFrequency: "monthly",
    priority: 0.88,
  }));

  return [
    ...staticRoutes,
    ...serviceRoutes,
    ...pesticideRoutes,
    ...moleculeRoutes,
    ...industryRoutes,
    ...locationRoutes,
    ...bestPesticidesByCityRoutes,
    ...guideRoutes,
  ];
}
