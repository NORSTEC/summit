/* eslint-disable @next/next/no-img-element -- logos come from an external CDN, some as SVG/HEIF */
import type { CSSProperties } from "react";
import { imageUrl, type Logo } from "@/content/summit";
import ArrowIcon from "@/components/ui/ArrowIcon";

// Optical sizing: every logo gets roughly the same visual area, so square logos
// aren't tiny and very wide logos don't dominate. Dimensions come from the asset
// file name ("...-2500x652.png"); unknown sizes fall back to a 2:1 logo.
const TARGET_AREA = 10500; // px² at full size
const MAX_HEIGHT = 100; // px

function logoHeight(asset: string): number {
  const match = asset.match(/-(\d+)x(\d+)\.\w+$/);
  const ratio = match ? Number(match[1]) / Number(match[2]) : 2;
  return Math.min(MAX_HEIGHT, Math.round(Math.sqrt(TARGET_AREA / ratio)));
}

export default function LogoGrid({ logos }: { logos: Logo[] }) {
  return (
    <ul className="grid grid-cols-2 border-l border-t border-line sm:grid-cols-3 lg:grid-cols-4">
      {logos.map((item) => (
        <li key={item.name} className="border-b border-r border-line">
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex h-full flex-col p-5 transition-colors duration-300 hover:bg-[rgba(244,238,221,0.04)] focus-visible:-outline-offset-2 focus-visible:[outline:2px_solid_var(--color-acid)] sm:p-6"
          >
            <span className="flex h-28 items-center justify-center sm:h-32">
              <img
                src={imageUrl(item.logo, "h=320&fit=max")}
                alt={`${item.name} logo`}
                loading="lazy"
                style={{ "--logo-h": `${logoHeight(item.logo)}px` } as CSSProperties}
                className="h-[calc(var(--logo-h)*0.75)] w-auto max-w-[88%] object-contain opacity-90 transition-opacity duration-300 group-hover:opacity-100 sm:h-[var(--logo-h)]"
              />
            </span>
            <span className="mt-4 flex items-center justify-between gap-3 text-sm font-extralight text-paper/70 transition-colors group-hover:text-paper">
              {item.name}
              <ArrowIcon className="h-[15px] w-[15px] shrink-0 transition-transform duration-300 group-hover:translate-x-0.5" />
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
