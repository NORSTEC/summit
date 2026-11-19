import Link from "next/link";
import { HOME_ITEM, MENU_ITEMS } from "@/content/summit";
import { CONTAINER } from "@/components/ui/layout";
import Sparkle from "@/components/ui/Sparkle";

/**
 * Big menu (Summit 2027 / About us / Companies / Organizations).
 * Hover/focus — or the current page — slants the text into italic and fades in the NORSTEC star.
 */
export default function SiteMenu({
  active,
  includeHome = false,
  scroll,
  contentAnchor = false,
}: {
  active?: string;
  includeHome?: boolean;
  /** false = keep the scroll position when navigating (desktop in-page menu). */
  scroll?: boolean;
  /** Desktop navigation lands on the new content below the large menu. */
  contentAnchor?: boolean;
}) {
  const items = includeHome ? [HOME_ITEM, ...MENU_ITEMS] : MENU_ITEMS;
  return (
    <nav aria-label="Summit pages" className="font-sans text-paper">
      <ul>
        {items.map((item) => {
          const isActive = item.href === active;
          return (
            <li key={item.href} className="border-b border-faint">
              <Link
                href={contentAnchor ? `${item.href}#page-content` : item.href}
                scroll={scroll}
                aria-current={isActive ? "page" : undefined}
                className="group block focus-visible:outline-none"
              >
                <span
                  className={`${CONTAINER} block`}
                >
                  {/* Text lines up with the content; the star sits at the right end of the row. */}
                  <span className="flex items-center justify-between gap-2 py-3.5 md:py-[clamp(4px,0.8vw,8px)]">
                  <Sparkle
                    className={`order-2 h-auto w-[clamp(1.75rem,7vw,2.8rem)] shrink-0 text-emerald transition-opacity duration-[160ms] ease-[ease] ${
                      isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100"
                    }`}
                  />
                  <span
                    className={`order-1 inline-block w-fit origin-bottom-left text-[clamp(2.25rem,10vw,6.2rem)] font-extralight uppercase leading-[1.08] tracking-[0.01em] transition-[transform,color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-focus-visible:underline group-focus-visible:decoration-acid group-focus-visible:decoration-1 group-focus-visible:underline-offset-8 motion-reduce:transition-none ${
                      isActive ? "-skew-x-12 text-emerald" : "group-hover:-skew-x-12 group-focus-visible:-skew-x-12"
                    }`}
                  >
                    {item.label}
                  </span>
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
