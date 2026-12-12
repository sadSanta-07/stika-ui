import type { MetadataRoute } from "next";

const siteUrl = "https://stika-ui.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteUrl}/stickers`,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/draw`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/playground`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${siteUrl}/docs`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
