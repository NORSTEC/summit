import type { ReactNode } from "react";

// Re-mounts on every page change (unlike the layout), so the content under the menu
// rises in with a soft fade/blur each time you switch page.
export default function SiteTemplate({ children }: { children: ReactNode }) {
  return <div className="animate-page-in motion-reduce:animate-none">{children}</div>;
}
