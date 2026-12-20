import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { sitePaths } from "@/content/navigation";

const BASE_URL = "https://www.yuzhicloud.com";


export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];
  for (const locale of routing.locales) {
    for (const path of sitePaths) {
      entries.push({
        url: `${BASE_URL}/${locale}${path}`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: path === "" ? 1 : 0.8,
      });
    }
  }
  return entries;
}
