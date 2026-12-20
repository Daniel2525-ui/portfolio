import type { MetadataRoute } from "next";
import { SITE_URL } from "./site-url";

// One-page site: the whole portfolio lives at "/".
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: SITE_URL, lastModified: new Date(), changeFrequency: "monthly", priority: 1 }];
}
