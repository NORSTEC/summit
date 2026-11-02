"use client";

import { useEffect, useRef } from "react";
import type { TeamMember } from "@/content/summit";
import TeamCard from "@/components/team/TeamCard";

const SPEED_PX_PER_SECOND = 32; // auto-scroll speed
const RESUME_AFTER_MS = 2500; // pause after the visitor interacts
const FRICTION = 0.94; // momentum decay per 16 ms after a swipe
const EASE_IN_MS = 900; // auto-scroll fades back in instead of starting abruptly
const COPIES = 3; // the list is repeated so it loops endlessly in both directions

/**
 * Endless team carousel. It moves with a transform we control ourselves (not native
 * scrolling), so swipes glide out with momentum and the loop never interrupts them:
 *  - drifts slowly on its own (off for prefers-reduced-motion)
 *  - drag/swipe with touch or mouse, with inertia; vertical swipes still scroll the page
 *  - horizontal trackpad / shift-wheel scrolling
 *  - pauses while a mouse hovers it, so the mail / LinkedIn buttons are easy to click
 */
export default function TeamCarousel({ members }: { members: TeamMember[] }) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let loopWidth = 0;
    let offset = 0;
    let velocity = 0; // px per ms, positive = content moves left
    let lastTime = performance.now();
    let pausedUntil = 0;
    let autoFactor = 0; // 0 → 1 while auto-scroll eases back in
    let wheelPending = 0; // trackpad/wheel distance still to apply, smoothed over frames
    let frame = 0;
    let suppressClick = false;
    let hovering = false; // mouse over the carousel → no auto-drift
    let flippedCards = 0; // cards currently showing Timmus → no auto-drift
    let drag: {
      id: number;
      startX: number;
      startY: number;
      startOffset: number;
      lastX: number;
      lastT: number;
      moved: boolean;
    } | null = null;

    // Width of one copy of the list.
    const measure = () => {
      const cards = track.querySelectorAll<HTMLElement>("[data-card]");
      const first = cards[0];
      const firstOfSecondCopy = cards[members.length];
      if (first && firstOfSecondCopy) loopWidth = firstOfSecondCopy.offsetLeft - first.offsetLeft;
    };

    // Keep the offset inside the middle copy, so there are always cards on both sides.
    const wrap = (value: number) => {
      if (!loopWidth) return value;
      return loopWidth + ((((value - loopWidth) % loopWidth) + loopWidth) % loopWidth);
    };

    const render = () => {
      track.style.transform = `translate3d(${-offset}px, 0, 0)`;
    };

    const pause = () => {
      pausedUntil = performance.now() + RESUME_AFTER_MS;
    };

    const tick = (now: number) => {
      const dt = Math.min(now - lastTime, 64);
      lastTime = now;
      if (!drag && loopWidth) {
        if (Math.abs(wheelPending) > 0.1) {
          // Apply wheel input gradually, in step with the display, instead of per event.
          const step = wheelPending * (1 - Math.pow(0.6, dt / 16));
          wheelPending -= step;
          offset = wrap(offset + step);
          autoFactor = 0;
          pause();
        } else if (Math.abs(velocity) > 0.01) {
          offset = wrap(offset + velocity * dt);
          velocity *= Math.pow(FRICTION, dt / 16);
          autoFactor = 0;
          pause();
        } else if (!reduceMotion && !hovering && !flippedCards && now > pausedUntil) {
          velocity = 0;
          autoFactor = Math.min(1, autoFactor + dt / EASE_IN_MS);
          // ease-in-out so the drift starts and settles smoothly
          const eased = autoFactor * autoFactor * (3 - 2 * autoFactor);
          offset = wrap(offset + (SPEED_PX_PER_SECOND * eased * dt) / 1000);
        } else {
          autoFactor = 0;
        }
        render();
      }
      frame = requestAnimationFrame(tick);
    };

    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType === "mouse" && event.button !== 0) return;
      drag = {
        id: event.pointerId,
        startX: event.clientX,
        startY: event.clientY,
        startOffset: offset,
        lastX: event.clientX,
        lastT: event.timeStamp,
        moved: false,
      };
      velocity = 0;
      pause();
    };

    const onPointerMove = (event: PointerEvent) => {
      if (!drag || event.pointerId !== drag.id) return;
      const dx = event.clientX - drag.startX;
      const dy = event.clientY - drag.startY;

      if (!drag.moved) {
        if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
        // Mostly vertical: it's a page scroll, let the browser have it.
        if (Math.abs(dy) > Math.abs(dx)) {
          drag = null;
          return;
        }
        drag.moved = true;
        viewport.setPointerCapture(event.pointerId);
        viewport.dataset.dragging = "true";
      }

      const step = event.clientX - drag.lastX;
      const dt = event.timeStamp - drag.lastT;
      if (dt > 0) velocity = 0.8 * (-step / dt) + 0.2 * velocity;
      drag.lastX = event.clientX;
      drag.lastT = event.timeStamp;

      offset = wrap(drag.startOffset - dx);
      render();
    };

    const onPointerUp = (event: PointerEvent) => {
      if (!drag || event.pointerId !== drag.id) return;
      const { moved, lastT } = drag;
      drag = null;
      delete viewport.dataset.dragging;
      // Finger held still before letting go → no fling.
      if (!moved || event.type === "pointercancel" || event.timeStamp - lastT > 80) velocity = 0;
      // Cap the fling so a fast flick doesn't spin the whole team past.
      velocity = Math.max(-4, Math.min(4, velocity));
      if (moved) {
        suppressClick = true;
        window.setTimeout(() => (suppressClick = false), 300);
      }
      pause();
    };

    // A drag shouldn't also open the mail / LinkedIn link under the finger.
    const onClick = (event: MouseEvent) => {
      if (!suppressClick) return;
      event.preventDefault();
      event.stopPropagation();
      suppressClick = false;
    };

    // Horizontal trackpad / shift+wheel.
    const onWheel = (event: WheelEvent) => {
      const dx = event.shiftKey && !event.deltaX ? event.deltaY : event.deltaX;
      if (Math.abs(dx) <= Math.abs(event.shiftKey ? 0 : event.deltaY)) return;
      event.preventDefault();
      velocity = 0;
      wheelPending += dx;
      pause();
    };

    // Keyboard users: bring the focused card into view. Only for keyboard focus — a mouse
    // click also focuses the link, and moving the card then would pull the link away
    // from under the cursor so the click never lands.
    const onFocusIn = (event: FocusEvent) => {
      const target = event.target as HTMLElement;
      if (!target.matches(":focus-visible")) return;
      const card = target.closest<HTMLElement>("[data-card]");
      const first = track.querySelector<HTMLElement>("[data-card]");
      if (!card || !first) return;
      velocity = 0;
      wheelPending = 0;
      pause();
      const cardBox = card.getBoundingClientRect();
      const viewBox = viewport.getBoundingClientRect();
      if (cardBox.left >= viewBox.left && cardBox.right <= viewBox.right) return; // already fully visible
      offset = wrap(loopWidth + card.offsetLeft - first.offsetLeft);
      render();
    };

    // A card flipped to (or back from) Timmus.
    const onCardFlip = (event: Event) => {
      flippedCards = Math.max(0, flippedCards + ((event as CustomEvent<boolean>).detail ? 1 : -1));
      pause();
    };

    // Hold the drift while a mouse is over the carousel, so the buttons are easy to hit.
    const onPointerEnter = (event: PointerEvent) => {
      if (event.pointerType === "mouse") hovering = true;
    };
    const onPointerLeave = (event: PointerEvent) => {
      if (event.pointerType === "mouse") hovering = false;
    };

    const onResize = () => {
      measure();
      offset = wrap(offset);
      render();
    };

    measure();
    offset = loopWidth;
    render();

    viewport.addEventListener("pointerdown", onPointerDown);
    viewport.addEventListener("pointermove", onPointerMove);
    viewport.addEventListener("pointerup", onPointerUp);
    viewport.addEventListener("pointercancel", onPointerUp);
    viewport.addEventListener("click", onClick, true);
    viewport.addEventListener("wheel", onWheel, { passive: false });
    viewport.addEventListener("focusin", onFocusIn);
    viewport.addEventListener("cardflip", onCardFlip);
    viewport.addEventListener("pointerenter", onPointerEnter);
    viewport.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("resize", onResize);
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      viewport.removeEventListener("pointerdown", onPointerDown);
      viewport.removeEventListener("pointermove", onPointerMove);
      viewport.removeEventListener("pointerup", onPointerUp);
      viewport.removeEventListener("pointercancel", onPointerUp);
      viewport.removeEventListener("click", onClick, true);
      viewport.removeEventListener("wheel", onWheel);
      viewport.removeEventListener("focusin", onFocusIn);
      viewport.removeEventListener("cardflip", onCardFlip);
      viewport.removeEventListener("pointerenter", onPointerEnter);
      viewport.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("resize", onResize);
    };
  }, [members.length]);

  return (
    <div
      ref={viewportRef}
      role="region"
      aria-label="Team NORSTEC Summit 2027"
      data-carousel
      onDragStart={(event) => event.preventDefault()}
      className="cursor-grab touch-pan-y select-none overflow-x-clip py-2 data-[dragging=true]:cursor-grabbing"
    >
      <div ref={trackRef} className="bleed-x -ml-2.5 flex w-max will-change-transform">
        {Array.from({ length: COPIES }, (_, copy) => (
          <ul key={copy} aria-hidden={copy !== 0 ? true : undefined} className="flex shrink-0">
            {members.map((member) => (
              <li key={member.name} data-card className="w-[clamp(220px,62vw,290px)] shrink-0 px-2.5">
                <TeamCard member={member} decorative={copy !== 0} flippable />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
