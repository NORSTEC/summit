import { ABOUT } from "@/content/summit";
import { BODY, CONTAINER, H2, SECTION } from "@/components/ui/layout";

// "Norway’s most important meeting place…" — intro + key facts on the Summit 2027 front page.
export default function SummitIntro() {
  return (
    <section aria-labelledby="summit-intro-title" className={SECTION}>
      <div id="page-content" tabIndex={-1} className={`${CONTAINER} scroll-mt-28 outline-none`}>
        <h2 id="summit-intro-title" className={H2}>
          {ABOUT.title}
        </h2>
        <div className={`mt-6 space-y-5 ${BODY}`}>
          {ABOUT.intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        {/* Key facts as ruled rows — same hairline as the footnote divider on /about */}
        <dl className="mt-10 border-t border-line">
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
    </section>
  );
}
