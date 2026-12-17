import type { MetadataRoute } from "next";

import { brandContent } from "@/lib/site-data";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    host: brandContent.siteUrl,
    sitemap: `${brandContent.siteUrl}/sitemap.xml`,
  };
}
