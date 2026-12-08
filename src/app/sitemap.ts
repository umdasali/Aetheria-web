import type { MetadataRoute } from "next";
import { apps } from "@/lib/apps";
import { policies } from "@/lib/policies";
import { abs, LAST_UPDATED } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(LAST_UPDATED);
  return [
    { url: abs("/"), lastModified, changeFrequency: "weekly", priority: 1 },
    ...apps.map((a) => ({
      url: abs(`/apps/${a.slug}`),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: a.status === "live" ? 0.9 : 0.7,
    })),
    { url: abs("/privacy"), lastModified, changeFrequency: "yearly", priority: 0.4 },
    ...policies.map((p) => ({ url: abs(`/privacy/${p.slug}`), lastModified: new Date(p.isoUpdated), changeFrequency: "yearly" as const, priority: 0.4 })),
  ];
}
