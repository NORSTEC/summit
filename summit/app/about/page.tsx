import type { Metadata } from "next";
import { pageMetadata } from "@/config/seo";
import SubpageHeader from "@/components/layout/SubpageHeader";
import PageIntro from "@/components/layout/PageIntro";
import JoinCta from "@/components/layout/JoinCta";
import { ABOUT } from "@/content/summit";
import { BODY, CONTAINER, H2, PAGE_END, SECTION } from "@/components/ui/layout";

const title = "About us | NORSTEC Summit 2027";
const description =
  "NORSTEC Summit is Norway’s largest student-driven meeting place for the space industry – an expo, talks and panel discussions at Trondheim Spektrum.";

export const metadata: Metadata = pageMetadata({ title, description, path: "/about" });

export default function AboutPage() {
  return (
    <main className={`font-sans text-paper ${PAGE_END}`}>
      <SubpageHeader active="/about" />

      <PageIntro label="About us" title={ABOUT.title}>
        {ABOUT.intro.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </PageIntro>

      {/* Key facts as ruled rows — same hairline as the footnote divider below */}
      <div className={`${CONTAINER} mt-10`}>
        <dl className="border-t border-line">
          {ABOUT.facts.map((fact) => (
            <div
              key={fact.label}
              className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 border-b border-line py-[clamp(12px,1.8vw,22px)]"
            >
              <dt className="order-2 text-lg font-extralight text-paper/70">{fact.label}</dt>
              <dd className="order-1 text-[clamp(1.8rem,4.2vw,3.1rem)] font-extralight leading-[1.1]">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>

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

      <JoinCta />
    </main>
  );
}
