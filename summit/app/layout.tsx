import { Jost, Space_Mono } from "next/font/google";
import "./globals.css";
import type { Metadata } from "next";
import HeatmapBackground from "@/components/heatmap/HeatmapBackground";
import { SITE_URL, SUMMIT_DATE } from "@/config/summit";

const jost = Jost({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500"],
  variable: "--font-jost",
  display: "swap",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-space-mono",
  display: "swap",
});

const GRAIN_STYLE: React.CSSProperties = {
  backgroundImage:
    "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
  backgroundSize: "140px 140px",
};

const DESCRIPTION =
  "Meet your future here — NORSTEC Summit, Trondheim Spektrum, 12 March 2027.";

// Rebuild the metadata at most once an hour so the day count in the title stays current.
export const revalidate = 3600;

export function generateMetadata(): Metadata {
  const MS_PER_DAY = 1000 * 60 * 60 * 24;
  const days = Math.max(0, Math.ceil((SUMMIT_DATE.getTime() - Date.now()) / MS_PER_DAY));
  const title = days === 0 ? "Today! | NORSTEC Summit 2027" : `${days} Days | NORSTEC Summit 2027`;

  return {
    title,
    description: DESCRIPTION,
    metadataBase: new URL(SITE_URL),
    alternates: { canonical: "/" },
    openGraph: {
      type: "website",
      siteName: "NORSTEC Summit",
      title,
      description: DESCRIPTION,
      url: "/",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: DESCRIPTION,
    },
  };
}

export default function RootLayout({
                                     children,
                                   }: {
  children: React.ReactNode;
}) {
    return (
        <html lang="en" className={`${jost.variable} ${spaceMono.variable}`}>
        <body className="relative isolate min-h-svh bg-[var(--color-void)]">

        <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(125%_90%_at_50%_-8%,rgba(85,112,242,0.55),rgba(85,112,242,0)_58%),linear-gradient(180deg,#1b2a6b_0%,#141a3a_44%,var(--color-void)_100%)]"
        >
            <div
                style={GRAIN_STYLE}
                className="absolute inset-0 opacity-[0.16] mix-blend-overlay"
            />
            <div className="absolute inset-0 bg-[radial-gradient(120%_100%_at_50%_42%,transparent_52%,rgba(0,0,0,0.5))]" />
        </div>
        <HeatmapBackground />
        <div className="relative z-0">
            {children}
        </div>
        </body>
        </html>
    );
}
