import type { MetadataRoute } from "next";
import { brandContent } from "@/lib/site-data";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/game"].map(path => ({ url: brandContent.siteUrl + path, lastModified: new Date() }));
}
