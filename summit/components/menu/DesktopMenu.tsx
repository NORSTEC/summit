"use client";

import { usePathname } from "next/navigation";
import SiteMenu from "@/components/menu/SiteMenu";

// The big in-page menu (desktop): "Summit 2027" + the three pages, current page marked.
// scroll={false} keeps you where you are — only the content under the menu changes.
export default function DesktopMenu() {
  return <SiteMenu active={usePathname()} includeHome scroll={false} />;
}
