"use client";

import { useState, type ReactNode } from "react";
import { GLOW_TILE, GLOW_TILE_LIGHTS } from "@/components/team/glow";

/**
 * Easter egg for the launch-party bingo: tap a team photo and the card flips over to
 * reveal Timmus, our mascot, framed like the portraits. Tap again to flip back.
 */
export default function FlipPhoto({
  children,
  name,
  decorative = false,
}: {
  children: ReactNode;
  name: string;
  decorative?: boolean;
}) {
  const [flipped, setFlipped] = useState(false);

  const toggle = (event: React.MouseEvent<HTMLButtonElement>) => {
    const next = !flipped;
    setFlipped(next);
    // Let the carousel hold still while Timmus is showing.
    event.currentTarget.dispatchEvent(new CustomEvent("cardflip", { bubbles: true, detail: next }));
  };

  return (
    <button
      type="button"
      onClick={toggle}
      tabIndex={decorative ? -1 : undefined}
      aria-pressed={flipped}
      aria-label={`Flip the photo of ${name}`}
      data-flipped={flipped}
      className="flip-card block aspect-square w-full cursor-pointer focus-visible:outline-offset-4 focus-visible:[outline:2px_solid_var(--color-acid)]"
    >
      <span className="flip-inner block h-full w-full">
        <span className="flip-face block h-full w-full">{children}</span>
        <span className={`flip-face flip-back ${GLOW_TILE}`} aria-hidden="true">
          <span className={GLOW_TILE_LIGHTS} />
          {/* eslint-disable-next-line @next/next/no-img-element -- small static easter-egg image */}
          <img
            src="/images/timmus.webp"
            alt=""
            draggable={false}
            decoding="async"
            className="absolute inset-x-0 bottom-0 mx-auto h-[80%] w-auto max-w-none"
          />
        </span>
      </span>
    </button>
  );
}
