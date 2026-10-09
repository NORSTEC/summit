"use client";

import { useEffect, useRef } from "react";
import type { TeamMember } from "@/content/summit";
import TeamCard from "@/components/team/TeamCard";

const SPEED_PX_PER_SECOND = 32; // auto-scroll speed
const RESUME_AFTER_MS = 2500; // pause after the visitor swipes/drags/scrolls
const COPIES = 3; // the list is repeated so it can loop endlessly in both directions

// The track scrolls horizontally, which also clips vertically — py-16/-my-16 gives the
// cards' drop shadows room so they don't end in a hard line under the carousel.

/**
 * Endless team carousel: drifts slowly on its own, and visitors can swipe
 * (touch/trackpad) or drag (mouse) back and forth. Auto-scroll pauses while
 * they interact and is off for prefers-reduced-motion.
 */
export default function TeamCarousel({ members }: { members: TeamMember[] }) {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let position = 0;
    let loopWidth = 0;
    let lastTime = performance.now();
    let pausedUntil = 0;
    let frame = 0;
    let drag: { x: number; start: number; moved: boolean } | null = null;

    // Width of one full copy of the list (distance between the first card of copy 1 and copy 2).
    const measure = () => {
      const cards = track.querySelectorAll<HTMLElement>("[data-card]");
      const first = cards[0];
      const firstOfSecondCopy = cards[members.length];
      if (!first || !firstOfSecondCopy) return;
      loopWidth = firstOfSecondCopy.offsetLeft - first.offsetLeft;
    };

    // Keep the scroll position inside the middle copy so there is always content on both sides.
    const wrap = (value: number) => {
      if (!loopWidth) return value;
      if (value < loopWidth * 0.5) return value + loopWidth;
      if (value > loopWidth * 1.5) return value - loopWidth;
      return value;
    };

    const pause = () => {
      pausedUntil = performance.now() + RESUME_AFTER_MS;
    };

    const tick = (now: number) => {
      const delta = Math.min(now - lastTime, 64);
      lastTime = now;
      if (!reduceMotion && !drag && now > pausedUntil && loopWidth) {
        position = wrap(position + (SPEED_PX_PER_SECOND * delta) / 1000);
        track.scrollLeft = position;
      }
      frame = requestAnimationFrame(tick);
    };

    // Native scrolling (touch swipe, trackpad, wheel) — follow it and keep it looping.
    const onScroll = () => {
      if (performance.now() <= pausedUntil || drag) {
        const wrapped = wrap(track.scrollLeft);
        if (Math.abs(wrapped - track.scrollLeft) > 1) track.scrollLeft = wrapped;
        position = wrapped;
      }
    };

    // Mouse drag (touch uses native scrolling).
    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || event.button !== 0) return;
      drag = { x: event.clientX, start: track.scrollLeft, moved: false };
      track.setPointerCapture(event.pointerId);
      track.dataset.dragging = "true";
    };
    const onPointerMove = (event: PointerEvent) => {
      if (!drag) return;
      const dx = event.clientX - drag.x;
      if (Math.abs(dx) > 3) drag.moved = true;
      track.scrollLeft = wrap(drag.start - dx);
      if (Math.abs(track.scrollLeft - (drag.start - dx)) > 1) {
        // We wrapped mid-drag: re-anchor so the drag continues smoothly.
        drag.start = track.scrollLeft;
        drag.x = event.clientX;
      }
    };
    const onPointerUp = (event: PointerEvent) => {
      if (!drag) return;
      const moved = drag.moved;
      drag = null;
      track.releasePointerCapture(event.pointerId);
      delete track.dataset.dragging;
      position = track.scrollLeft;
      pause();
      if (moved) {
        // Swallow the click that follows a drag.
        track.addEventListener("click", (e) => e.preventDefault(), { capture: true, once: true });
      }
    };

    const onResize = () => {
      measure();
      position = wrap(track.scrollLeft);
      track.scrollLeft = position;
    };

    measure();
    position = loopWidth;
    track.scrollLeft = position;

    track.addEventListener("scroll", onScroll, { passive: true });
    track.addEventListener("wheel", pause, { passive: true });
    track.addEventListener("touchstart", pause, { passive: true });
    track.addEventListener("touchmove", pause, { passive: true });
    track.addEventListener("pointerdown", onPointerDown);
    track.addEventListener("pointermove", onPointerMove);
    track.addEventListener("pointerup", onPointerUp);
    track.addEventListener("pointercancel", onPointerUp);
    track.addEventListener("focusin", pause);
    window.addEventListener("resize", onResize);
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      track.removeEventListener("scroll", onScroll);
      track.removeEventListener("wheel", pause);
      track.removeEventListener("touchstart", pause);
      track.removeEventListener("touchmove", pause);
      track.removeEventListener("pointerdown", onPointerDown);
      track.removeEventListener("pointermove", onPointerMove);
      track.removeEventListener("pointerup", onPointerUp);
      track.removeEventListener("pointercancel", onPointerUp);
      track.removeEventListener("focusin", pause);
      window.removeEventListener("resize", onResize);
    };
  }, [members.length]);

  return (
    <div
      ref={trackRef}
      role="region"
      aria-label="Team NORSTEC Summit 2027"
      className="no-scrollbar bleed-x -my-16 flex cursor-grab select-none gap-5 overflow-x-auto py-16 data-[dragging=true]:cursor-grabbing"
    >
      {Array.from({ length: COPIES }, (_, copy) => (
        <ul key={copy} aria-hidden={copy !== 0 ? true : undefined} className="flex shrink-0 gap-5">
          {members.map((member) => (
            <li key={member.name} data-card className="w-[clamp(210px,60vw,270px)] shrink-0">
              <TeamCard member={member} decorative={copy !== 0} />
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}
