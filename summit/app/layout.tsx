import { Jost, Space_Mono } from "next/font/google";
import "./globals.css";
import type { Metadata, Viewport } from "next";
import HeatmapBackground from "@/components/heatmap/HeatmapBackground";
import Footer from "@/components/footer/Footer";
import MobileMenu from "@/components/menu/MobileMenu";
import { ROOT_METADATA, SITE_DESCRIPTION, pageMetadata } from "@/config/seo";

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

export const viewport: Viewport = {
  themeColor: "#141a3a",
  colorScheme: "dark",
};

// Static title for search results and link previews — a day count here would go stale in
// Google's index (it caches titles for days). The browser tab still counts down: the hero
// updates document.title on the front page (see components/landing/Hero.tsx).
export const metadata: Metadata = {
  ...ROOT_METADATA,
  ...pageMetadata({
    title: "NORSTEC Summit 2027 – 11 March, Trondheim Spektrum",
    description: SITE_DESCRIPTION,
    path: "/",
  }),
};

export default function RootLayout({
                                     children,
                                   }: {
  children: React.ReactNode;
}) {
    return (
        <html lang="en" data-scroll-behavior="smooth" className={`${jost.variable} ${spaceMono.variable}`}>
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
            <Footer />
            <MobileMenu />
        </div>
        </body>
        </html>
    );
}
