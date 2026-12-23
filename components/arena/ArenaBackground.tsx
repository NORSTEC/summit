"use client";

import { useEffect, useRef, useState } from "react";
import { INSIDE_FROM } from "@/config/summit";

type Version = "outside" | "inside";
type Arena = { setSpin: (on: boolean) => void; stop: () => void };

const LABEL: Record<Version, string> = {
  outside:
    "Rotating 3D drawing of the outside of Sluppen Arena, with lit windows, a covered entrance, a sign on the wall, and two searchlights beside it that are switched off.",
  inside:
    "Rotating 3D drawing of Sluppen Arena. Two searchlights next to the building sweep the sky. Inside are the stage hall with seating, and a lounge and entrance area with exhibition stands.",
};

// The rotating line drawing of Sluppen Arena behind the hero text (the drawing itself is arena.js).
// Before the summit it shows the outside with the searchlights switched off; from INSIDE_FROM the inside,
// with the searchlights on. ?v=outside or ?v=inside overrides the date, for testing.
// The version is picked in the browser, so a statically built page still switches on the right day.
export default function ArenaBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const arenaRef = useRef<Arena | null>(null);
  const [version, setVersion] = useState<Version | null>(null);
  // null until the drawing runs. Without WebGL2 there is no drawing, and no pause button either
  const [spinning, setSpinning] = useState<boolean | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const chosen = new URLSearchParams(window.location.search).get("v");
    const picked: Version =
      chosen === "inside" || chosen === "outside" ? chosen : Date.now() >= INSIDE_FROM.getTime() ? "inside" : "outside";
    let cancelled = false;
    // Loaded in the browser only: the drawing needs the DOM and WebGL, and stays out of the first bundle
    import("./arena").then(({ startArena }) => {
      if (cancelled) return;
      setVersion(picked);
      const above = canvas.parentElement?.querySelector("[data-arena-above]");
      arenaRef.current = startArena(canvas, { version: picked, onSpin: setSpinning, above });
    });
    return () => {
      cancelled = true;
      arenaRef.current?.stop();
      arenaRef.current = null;
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        role="img"
        aria-label={version ? LABEL[version] : "Rotating 3D drawing of Sluppen Arena."}
        className="absolute inset-0 z-[1] h-full w-full cursor-grab touch-pan-y active:cursor-grabbing md:[mask-image:linear-gradient(90deg,#0007_38%,#000_66%)]"
      />
      {spinning !== null && (
        // Small and muted in the corner, level with the scroll arrow. Moving content needs a way to stop it
        <button
          type="button"
          onClick={() => arenaRef.current?.setSpin(!spinning)}
          aria-label={spinning ? "Pause rotation" : "Start rotation"}
          className="absolute bottom-[calc(clamp(20px,4vh,40px)+4px)] right-[clamp(12px,2.6vw,28px)] z-[4] grid h-10 w-10 cursor-pointer place-items-center rounded-full text-paper opacity-60 transition-opacity duration-500 hover:opacity-100 focus-visible:opacity-100 focus-visible:[outline:2px_solid_var(--color-acid)]"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-[19px] w-[19px]">
            <path d="M20.5 12a8.5 8.5 0 1 1-2.6-6.1" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M19.6 2.6v4.9h-4.9z" />
            <path d={spinning ? "M9 8.8h2v6.4H9zM13 8.8h2v6.4h-2z" : "M10 8.6l5.4 3.4-5.4 3.4z"} />
          </svg>
        </button>
      )}
    </>
  );
}
