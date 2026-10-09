import type { MetadataRoute } from "next";
import { SITE_DESCRIPTION } from "@/config/seo";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "NORSTEC Summit 2027",
    short_name: "NORSTEC Summit",
    description: SITE_DESCRIPTION,
    start_url: "/",
    display: "standalone",
    background_color: "#0e0a1a",
    theme_color: "#141a3a",
    icons: [
      { src: "/web-app-manifest-192x192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/web-app-manifest-512x512.png", sizes: "512x512", type: "image/png", purpose: "any" },
    ],
  };
}
