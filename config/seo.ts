import type { Metadata } from "next";
import { SITE_URL } from "@/config/summit";

// Shared SEO settings. Every page builds its metadata with `pageMetadata` so
// Open Graph / Twitter always carry the full set of fields (Next.js replaces,
// rather than merges, a page's `openGraph` object with the layout's).

export const SITE_NAME = "NORSTEC Summit";

export const SITE_DESCRIPTION =
  "NORSTEC Summit 2027 is Norway’s largest student-driven meeting place for the space industry – an expo, talks and panel discussions at Trondheim Spektrum on 11 March 2027.";

export const SOCIAL_LINKS = {
  instagram: "https://www.instagram.com/norstecsummit/",
  linkedin: "https://www.linkedin.com/company/norstec-summit",
  youtube: "https://www.youtube.com/@NORSTEC-NO",
};

export const SUMMIT_EMAIL = "summit@norstec.no";

export const SHARE_IMAGE_ALT = "NORSTEC Summit 2027 – 11 March 2027, Trondheim Spektrum";

export function pageMetadata({
  title,
  description,
  path,
  shareTitle = title,
}: {
  title: string;
  description: string;
  path: string;
  /** Title for link previews (defaults to the page title). */
  shareTitle?: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: "en_US",
      url: path,
      title: shareTitle,
      description,
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: SHARE_IMAGE_ALT }],
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description,
      images: [{ url: "/twitter-image", alt: SHARE_IMAGE_ALT }],
    },
  };
}

export const ROOT_METADATA: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  keywords: [
    "NORSTEC Summit",
    "NORSTEC Summit 2027",
    "NORSTEC",
    "space conference Norway",
    "space industry Norway",
    "student conference",
    "romfart",
    "romindustri",
    "studentkonferanse",
    "Trondheim Spektrum",
    "Trondheim",
    "space careers",
  ],
  authors: [{ name: "NORSTEC", url: "https://norstec.no" }],
  creator: "NORSTEC",
  publisher: "NORSTEC",
  category: "technology",
  formatDetection: { telephone: false, email: false, address: false },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
};
