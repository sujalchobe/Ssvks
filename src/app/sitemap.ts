import type { MetadataRoute } from "next";
import { absolute, legalDocs, localPage, services, workSlugs } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: absolute("/"), lastModified: now, changeFrequency: "weekly", priority: 1 },
    ...services.map((s) => ({ url: absolute(`/services/${s.slug}`), lastModified: now, changeFrequency: "monthly" as const, priority: 0.9 })),
    { url: absolute(localPage.path), lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    ...Object.values(workSlugs).map((slug) => ({ url: absolute(`/work/${slug}`), lastModified: now, changeFrequency: "monthly" as const, priority: 0.7 })),
    ...Object.values(legalDocs).map((d) => ({ url: absolute(d.path), lastModified: now, changeFrequency: "yearly" as const, priority: 0.3 })),
  ];
}
