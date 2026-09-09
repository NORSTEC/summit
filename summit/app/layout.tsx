import { Jost, Space_Mono } from "next/font/google";
import "./globals.css";
import HeatmapBackground from "@/components/heatmap/HeatmapBackground";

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

export const metadata = {
  title: "NORSTEC Summit 2027",
  description: "Meet your future here — NORSTEC Summit, Trondheim Spektrum, 12 March 2027.",
};

export default function RootLayout({
                                     children,
                                   }: {
  children: React.ReactNode;
}) {
    return (
        <html lang="en" className={`${jost.variable} ${spaceMono.variable}`}>
        <body className="relative bg-[var(--color-void)]">

        <div
            aria-hidden="true"
            className="fixed inset-0 -z-20 bg-[radial-gradient(125%_90%_at_50%_-8%,rgba(85,112,242,0.55),rgba(85,112,242,0)_58%),linear-gradient(180deg,#1b2a6b_0%,#141a3a_44%,var(--color-void)_100%)]"
        />
        <HeatmapBackground />
        <div className="relative z-0">
            {children}
        </div>
        </body>
        </html>
    );
}