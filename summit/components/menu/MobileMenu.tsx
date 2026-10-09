"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import SiteMenu from "@/components/menu/SiteMenu";
import GlassButton from "@/components/buttons/GlassButton";
import { CONTAINER } from "@/components/ui/layout";

const LINE = "absolute left-1/2 top-1/2 h-[1.75px] w-[18px] -translate-x-1/2 rounded-full bg-paper transition-[translate,rotate] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none";

/**
 * Phones only: a glass menu button (two thin lines that turn into an X) opening a
 * full-screen overlay with the same big menu as on desktop.
 */
export default function MobileMenu() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  function setMenu(next: boolean) {
    setOpen(next);
    document.documentElement.style.overflow = next ? "hidden" : "";
  }

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenu(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 768) setMenu(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setMenu(!open)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        className="liquid-glass-strong fixed right-[clamp(20px,4vw,40px)] top-5 z-[60] h-12 w-12 cursor-pointer rounded-full text-paper transition-transform duration-300 active:scale-95 focus-visible:outline-offset-[3px] focus-visible:[outline:2px_solid_var(--color-acid)]"
      >
        <span aria-hidden="true" className={`${LINE} ${open ? "translate-y-0 rotate-45" : "-translate-y-[3.5px]"}`} />
        <span aria-hidden="true" className={`${LINE} ${open ? "translate-y-0 -rotate-45" : "translate-y-[3.5px]"}`} />
      </button>

      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        inert={!open}
        onClick={(event) => {
          // Close as soon as a link inside is followed.
          if ((event.target as HTMLElement).closest("a")) setMenu(false);
        }}
        className={`fixed inset-0 z-50 overflow-y-auto bg-[linear-gradient(180deg,rgba(27,42,107,0.92),rgba(20,26,58,0.94)_55%,rgba(14,10,26,0.96))] font-sans text-paper backdrop-blur-[24px] transition-opacity duration-300 motion-reduce:transition-none ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <div
          className={`pb-12 pt-24 transition-[translate,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
            open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
          }`}
        >
          <SiteMenu active={pathname} includeHome />
          <div className={`${CONTAINER} mt-10 flex flex-col items-start gap-6`}>
            <GlassButton href="/#contact">Contact us</GlassButton>
          </div>
        </div>
      </div>
    </div>
  );
}
