"use client";

import { useRef, type ReactNode } from "react";
import { CREDITS } from "@/content/summit";
import TeamCard from "@/components/team/TeamCard";
import Dot from "@/components/ui/Dot";

const CLOSE_BUTTON =
  "liquid-glass flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-paper transition-transform duration-300 hover:-translate-y-px focus-visible:outline-offset-[3px] focus-visible:[outline:2px_solid_var(--color-acid)]";

/**
 * "Developer & Design" credits. Every trigger opens the same glass modal with
 * the two of us as team cards. Uses <dialog> for focus handling and Esc-to-close.
 */
export default function CreditsDialog() {
  const dialogRef = useRef<HTMLDialogElement>(null);

  function open() {
    dialogRef.current?.showModal();
    document.documentElement.style.overflow = "hidden";
  }

  function close() {
    dialogRef.current?.close();
  }

  const trigger = (children: ReactNode, className = "") => (
    <button type="button" onClick={open} className={`contact-link cursor-pointer text-left ${className}`}>
      {children}
    </button>
  );

  return (
    <>
      <p className="text-sm font-extralight text-paper/70">
        {trigger("Developer & Design", "text-paper/70")}
        <Dot className="mx-2" />
        {trigger(CREDITS[0].name, "text-paper")}
        <span className="mx-1.5">&amp;</span>
        {trigger(CREDITS[1].name, "text-paper")}
      </p>

      <dialog
        ref={dialogRef}
        aria-labelledby="credits-title"
        onClose={() => {
          document.documentElement.style.overflow = "";
        }}
        onClick={(event) => {
          // A click on the backdrop lands on the <dialog> itself.
          if (event.target === event.currentTarget) close();
        }}
        className="m-auto max-h-[calc(100svh-32px)] w-[min(640px,calc(100vw-32px))] overflow-visible bg-transparent p-0 text-paper backdrop:bg-[rgba(14,10,26,0.55)] backdrop:backdrop-blur-[6px] open:animate-dialog-in"
      >
        <div className="liquid-glass max-h-[calc(100svh-32px)] overflow-y-auto rounded-[28px] p-4 font-sans sm:p-6">
          <div className="flex items-start justify-between gap-6 px-1 pb-5 pt-1">
            <h2 id="credits-title" className="text-[clamp(1.6rem,3vw,2.2rem)] font-light leading-tight">
              Developer &amp; Design
            </h2>
            <button type="button" onClick={close} className={CLOSE_BUTTON} aria-label="Close">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" className="h-4 w-4">
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {CREDITS.map((person) => (
              <TeamCard key={person.name} member={person} />
            ))}
          </div>
        </div>
      </dialog>
    </>
  );
}
