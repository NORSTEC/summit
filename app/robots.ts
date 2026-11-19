import type { MetadataRoute } from "next";
import { SITE_URL } from "@/config/summit";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/test" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
