import { Jost, Space_Mono } from "next/font/google";
import "./globals.css";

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
      <body>{children}</body>
      </html>
  );
}