import type { MetadataRoute } from "next";
import { brandConfig } from "@/config/brand";
import { servicesData } from "@/data/services";
import { portfolioProjects } from "@/data/projects";
import { insightsArticles } from "@/data/insights";

const SITE_LAST_MODIFIED = "2026-12-01";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = brandConfig.siteUrl.replace(/\/$/, "");

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${base}/`, lastModified: SITE_LAST_MODIFIED, priority: 1.0 },
    { url: `${base}/services`, lastModified: SITE_LAST_MODIFIED, priority: 0.9 },
    { url: `${base}/work`, lastModified: SITE_LAST_MODIFIED, priority: 0.9 },
    { url: `${base}/about`, lastModified: SITE_LAST_MODIFIED, priority: 0.8 },
    { url: `${base}/process`, lastModified: SITE_LAST_MODIFIED, priority: 0.8 },
    { url: `${base}/insights`, lastModified: SITE_LAST_MODIFIED, priority: 0.8 },
    { url: `${base}/contact`, lastModified: SITE_LAST_MODIFIED, priority: 0.9 },
    {
      url: `${base}/start-a-project`,
      lastModified: SITE_LAST_MODIFIED,
      priority: 0.9,
    },
    {
      url: `${base}/schedule-call`,
      lastModified: SITE_LAST_MODIFIED,
      priority: 0.9,
    },
    {
      url: `${base}/submit-review`,
      lastModified: SITE_LAST_MODIFIED,
      priority: 0.5,
    },
    {
      url: `${base}/privacy-policy`,
      lastModified: SITE_LAST_MODIFIED,
      priority: 0.3,
    },
    {
      url: `${base}/terms-and-conditions`,
      lastModified: SITE_LAST_MODIFIED,
      priority: 0.3,
    },
    {
      url: `${base}/cookie-policy`,
      lastModified: SITE_LAST_MODIFIED,
      priority: 0.3,
    },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = servicesData.map((s) => ({
    url: `${base}/services/${s.slug}`,
    lastModified: SITE_LAST_MODIFIED,
    priority: 0.8,
  }));

  const workRoutes: MetadataRoute.Sitemap = portfolioProjects.map((p) => ({
    url: `${base}/work/${p.slug}`,
    lastModified: SITE_LAST_MODIFIED,
    priority: 0.7,
  }));

  const insightRoutes: MetadataRoute.Sitemap = insightsArticles.map((a) => ({
    url: `${base}/insights/${a.slug}`,
    lastModified: a.publishedAt,
    priority: 0.7,
  }));

  return [...staticRoutes, ...serviceRoutes, ...workRoutes, ...insightRoutes];
}
