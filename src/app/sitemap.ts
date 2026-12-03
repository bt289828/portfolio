import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

// Static date (not `new Date()`) keeps the sitemap prerenderable under Cache Components.
const LAST_UPDATED = "2026-12-03";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: siteUrl.toString(), lastModified: LAST_UPDATED, changeFrequency: "monthly", priority: 1 }];
}
