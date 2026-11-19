import type { ReactNode } from "react";
import { BODY, CONTAINER, SECTION } from "@/components/ui/layout";

export default function PageIntro({ label, title, children }: { label: string; title: string; children?: ReactNode }) {
  return (
    <div className={`${CONTAINER} ${SECTION}`}>
      <h1 id="page-content" tabIndex={-1} aria-label={`${label}: ${title}`} className="scroll-mt-28 outline-none text-[clamp(1.9rem,4.6vw,3.8rem)] font-light leading-[1.08]">{title}</h1>
      {children && <div className={`mt-6 space-y-5 ${BODY}`}>{children}</div>}
    </div>
  );
}
