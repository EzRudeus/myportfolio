import type { MetadataRoute } from "next";
import { brandContent } from "@/lib/site-data";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: brandContent.siteUrl, lastModified: new Date() }];
}
