import type { MetadataRoute } from "next";

import { brandContent, seoContent, themeContent } from "@/lib/site-data";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: brandContent.manifestName,
    short_name: brandContent.name,
    description: seoContent.description,
    start_url: "/",
    display: "standalone",
    background_color: themeContent.backgroundColor,
    theme_color: themeContent.themeColor,
    lang: seoContent.locale,
    icons: [{ src: brandContent.logoImage, sizes: "400x400", type: "image/jpeg" }],
  };
}
