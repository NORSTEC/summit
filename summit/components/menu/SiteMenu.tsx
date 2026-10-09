import Link from "next/link";
import { HOME_ITEM, MENU_ITEMS } from "@/content/summit";
import { CONTAINER } from "@/components/ui/layout";
import Sparkle from "@/components/ui/Sparkle";

/**
 * Big three-item menu (About us / Companies / Organizations).
 * Hover/focus — or the current page — slants the text into italic and fades in the NORSTEC star.
 */
export default function SiteMenu({ active, includeHome = false }: { active?: string; includeHome?: boolean }) {
  const items = includeHome ? [HOME_ITEM, ...MENU_ITEMS] : MENU_ITEMS;
  return (
    <nav aria-label="Summit pages" className="font-sans text-paper">
      <ul>
        {items.map((item) => {
          const isActive = item.href === active;
          return (
            <li key={item.href} className="border-b border-faint">
              <Link
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className="group block focus-visible:outline-none"
              >
                <span
                  className={`${CONTAINER} block`}
                >
                  {/* On wide screens the star hangs in the margin so the text lines up with the content. */}
                  <span className="grid grid-cols-[clamp(2.25rem,6vw,4.5rem)_1fr] items-center py-[clamp(2px,0.6vw,8px)] xl:-ml-[4.5rem]">
                  <Sparkle
                    className={`h-auto w-[clamp(1.4rem,3.4vw,2.8rem)] text-emerald transition-opacity duration-[160ms] ease-[ease] ${
                      isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100"
                    }`}
                  />
                  <span
                    className={`inline-block w-fit origin-bottom-left text-[clamp(2.4rem,8.4vw,6.2rem)] font-extralight uppercase leading-[1.08] tracking-[0.01em] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-focus-visible:underline group-focus-visible:decoration-acid group-focus-visible:decoration-1 group-focus-visible:underline-offset-8 motion-reduce:transition-none ${
                      isActive ? "-skew-x-12" : "group-hover:-skew-x-12 group-focus-visible:-skew-x-12"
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
