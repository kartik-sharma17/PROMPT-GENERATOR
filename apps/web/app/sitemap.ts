import type { MetadataRoute } from "next";
import { SITE_URL, seoPages } from "@/data/seoPages";

export default function sitemap(): MetadataRoute.Sitemap {
  // Only list URLs that return 200 to a logged-out visitor.
  // /generate, /login, /verify etc. are excluded: they redirect or are not
  // meant for search. Update dates only when page content actually changes.
  const coreRoutes: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: new Date("2026-11-28"),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/choose-plan`,
      lastModified: new Date("2026-11-28"),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${SITE_URL}/about-us`,
      lastModified: new Date("2026-11-28"),
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: `${SITE_URL}/contact-us`,
      lastModified: new Date("2026-11-28"),
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${SITE_URL}/privacy`,
      lastModified: new Date("2026-11-28"),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/terms`,
      lastModified: new Date("2026-11-28"),
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  const seoRoutes: MetadataRoute.Sitemap = seoPages.map((p) => ({
    url: `${SITE_URL}/${p.slug}`,
    lastModified: new Date(p.updated),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...coreRoutes, ...seoRoutes];
}