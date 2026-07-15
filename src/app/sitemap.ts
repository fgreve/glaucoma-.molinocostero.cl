import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://glaucoma.molinocostero.cl";
  const lastmod = "2026-07-14";
  return [
    { url: `${base}/`, lastModified: lastmod, changeFrequency: "monthly", priority: 1.0 },
    { url: `${base}/faq`, lastModified: lastmod, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/sobre-nosotros`, lastModified: lastmod, changeFrequency: "yearly", priority: 0.5 },
  ];
}
