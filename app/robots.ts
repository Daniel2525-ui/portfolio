import type { MetadataRoute } from "next";
import { SITE_URL } from "./site-url";

export default function robots(): MetadataRoute.Robots {
  return {
    // The design mockups stay reachable by link, but out of Google results.
    rules: { userAgent: "*", allow: "/", disallow: "/mockups/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
