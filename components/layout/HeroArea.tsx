"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

// Hero + video sit on top of every page on desktop. On phones they're only on the
// front page — sub pages start straight with their content (menu is the hamburger).
export default function HeroArea({ children }: { children: ReactNode }) {
  const isHome = usePathname() === "/";
  return <div className={isHome ? undefined : "hidden md:block"}>{children}</div>;
}
