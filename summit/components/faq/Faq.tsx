import { FAQ } from "@/content/summit";
import { CONTAINER, H2, SECTION } from "@/components/ui/layout";
import RichText from "@/components/ui/RichText";

export default function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className={`relative scroll-mt-8 font-sans text-paper ${SECTION}`}>
      <div className={CONTAINER}>
        <h2 id="faq-title" className={H2}>
          Frequently asked questions
        </h2>

        <div className="mt-10 border-t border-line">
          {FAQ.map((item) => (
            <details key={item.question} className="group border-b border-line">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 text-lg font-light leading-snug transition-colors hover:text-emerald focus-visible:outline-offset-4 focus-visible:[outline:2px_solid_var(--color-acid)] md:text-xl [&::-webkit-details-marker]:hidden">
                {item.question}
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  aria-hidden="true"
                  className="mt-1 h-5 w-5 shrink-0 transition-transform duration-300 group-open:rotate-45 motion-reduce:transition-none"
                >
                  <path d="M12 4v16M4 12h16" />
                </svg>
              </summary>
              <div className="space-y-4 pb-7 pr-10 text-base leading-relaxed text-paper/80">
                {item.answer.map((paragraph) => (
                  <p key={paragraph}>
                    <RichText text={paragraph} />
                  </p>
                ))}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
