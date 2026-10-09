import type { MetadataRoute } from "next";
import { SITE_URL } from "@/config/summit";

const ROUTES = ["", "/about", "/companies", "/organizations"];

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map((route) => ({ url: `${SITE_URL}${route}`, lastModified: new Date() }));
}
