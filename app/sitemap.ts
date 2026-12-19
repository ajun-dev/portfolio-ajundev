import type { MetadataRoute } from "next";

const SITE_URL = "https://portfolio-ajundev.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: new Date("2026-12-20T01:25:00.000Z"),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
