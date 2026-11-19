import type { Metadata } from "next";
import { pageMetadata } from "@/config/seo";
import TeamSection from "@/components/team/TeamSection";
import { ABOUT } from "@/content/summit";
import { BODY, CONTAINER, H2, SECTION } from "@/components/ui/layout";

const title = "About us | NORSTEC Summit 2027";
const description =
  "Meet the team behind NORSTEC Summit 2027 and learn why we organize Norway’s largest student-driven meeting place for the space industry.";

export const metadata: Metadata = pageMetadata({ title, description, path: "/about" });

export default function AboutPage() {
  return (
    <>
      <TeamSection />

      <section aria-labelledby="why-title" className={SECTION}>
        <div className={CONTAINER}>
          <h2 id="why-title" className={H2}>
            {ABOUT.whyTitle}
          </h2>
          <div className={`mt-6 space-y-6 ${BODY}`}>
            {ABOUT.why.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <ol className="space-y-1 border-t border-line pt-5 text-sm font-extralight leading-relaxed text-paper/70">
              {ABOUT.footnotes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </>
  );
}
