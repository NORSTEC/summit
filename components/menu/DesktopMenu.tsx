"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import SiteMenu from "@/components/menu/SiteMenu";
import Sparkle from "@/components/ui/Sparkle";
import { HOME_ITEM, MENU_ITEMS } from "@/content/summit";

const ITEMS = [HOME_ITEM, ...MENU_ITEMS];

export default function DesktopMenu() {
  const pathname = usePathname();
  const menuRef = useRef<HTMLDivElement>(null);
  const [compactVisible, setCompactVisible] = useState(false);

  useEffect(() => {
    const menu = menuRef.current;
    if (!menu) return;

    // Only show the compact menu after the large menu has passed above the viewport.
    const observer = new IntersectionObserver(
      ([entry]) => setCompactVisible(!entry.isIntersecting && entry.boundingClientRect.bottom <= 88),
      { rootMargin: "-88px 0px 0px 0px" },
    );
    observer.observe(menu);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div ref={menuRef}>
        <SiteMenu active={pathname} includeHome contentAnchor />
      </div>

      <div
        aria-hidden={!compactVisible}
        inert={!compactVisible}
        className={`pointer-events-none fixed inset-x-0 top-5 z-40 hidden justify-center px-[clamp(20px,4vw,40px)] transition-[opacity,translate] duration-300 motion-reduce:transition-none md:flex ${
          compactVisible ? "translate-y-0 opacity-100" : "-translate-y-3 opacity-0"
        }`}
      >
        <nav
          aria-label="Summit quick navigation"
          className="liquid-glass-strong menu-surface pointer-events-auto flex items-center gap-1 rounded-full px-3 py-2 font-sans text-paper"
        >
          {ITEMS.map((item) => (
            <Link
              key={item.href}
              href={`${item.href}#page-content`}
              aria-current={pathname === item.href ? "page" : undefined}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-light uppercase tracking-[0.04em] transition-colors hover:bg-paper/5 focus-visible:outline-offset-2 focus-visible:[outline:2px_solid_var(--color-acid)] ${
                pathname === item.href ? "text-emerald" : "text-paper/85 hover:text-paper"
              }`}
            >
              {item.label}
              <Sparkle
                className={`h-4 w-4 shrink-0 text-emerald ${pathname === item.href ? "opacity-100" : "opacity-0"}`}
              />
            </Link>
          ))}
        </nav>
      </div>
    </>
  );
}
