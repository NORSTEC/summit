import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Link preview image (Facebook, LinkedIn, Slack, iMessage, Discord …) — 1200×630,
// generated at build time in the site's own style. Applies to every page.
export const alt = "NORSTEC Summit 2027 – 11 March 2027, Trondheim Spektrum";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const PAPER = "#f4eedd";

export default async function OpengraphImage() {
  const [thin, light] = await Promise.all([
    readFile(join(process.cwd(), "assets/fonts/jost-latin-200-normal.woff")),
    readFile(join(process.cwd(), "assets/fonts/jost-latin-300-normal.woff")),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          fontFamily: "Jost",
          color: PAPER,
          background: "linear-gradient(180deg, #1b2a6b 0%, #141a3a 52%, #0e0a1a 100%)",
        }}
      >
        {/* Glow, same colours as the hero: blue sky, emerald / acid / pink heat */}
        <div style={{ position: "absolute", left: -100, top: -1020, width: 1400, height: 1400, display: "flex", borderRadius: 9999, background: "radial-gradient(circle at 50% 50%, rgba(85,112,242,0.55) 0%, rgba(85,112,242,0) 70%)" }} />
        <div style={{ position: "absolute", left: 600, top: 20, width: 700, height: 700, display: "flex", borderRadius: 9999, background: "radial-gradient(circle at 50% 50%, rgba(34,182,127,0.5) 0%, rgba(34,182,127,0) 70%)" }} />
        <div style={{ position: "absolute", left: 820, top: -160, width: 520, height: 520, display: "flex", borderRadius: 9999, background: "radial-gradient(circle at 50% 50%, rgba(216,242,74,0.28) 0%, rgba(216,242,74,0) 70%)" }} />
        <div style={{ position: "absolute", left: 760, top: 280, width: 560, height: 560, display: "flex", borderRadius: 9999, background: "radial-gradient(circle at 50% 50%, rgba(255,126,168,0.32) 0%, rgba(255,126,168,0) 70%)" }} />

        <div style={{ position: "relative", display: "flex", flexDirection: "column", justifyContent: "center", gap: 40, width: "100%", padding: "72px 84px" }}>
          <div style={{ display: "flex", alignItems: "center", fontSize: 36, fontWeight: 300, color: "rgba(244,238,221,0.85)" }}>
            11 March 2027
            <div style={{ display: "flex", width: 9, height: 9, margin: "-6px 20px 0", borderRadius: 9999, background: "rgba(244,238,221,0.4)" }} />
            Trondheim Spektrum
          </div>

          <div style={{ display: "flex", fontSize: 172, fontWeight: 200, letterSpacing: 2, lineHeight: 0.9 }}>
            SUMMIT
            <span style={{ marginLeft: 40, color: "rgba(244,238,221,0.6)" }}>2027</span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Jost", data: thin, weight: 200, style: "normal" },
        { name: "Jost", data: light, weight: 300, style: "normal" },
      ],
    }
  );
}
