import GlassButton from "@/components/buttons/GlassButton";
import { CONTAINER, SECTION } from "@/components/ui/layout";

// "Want to be part of NORSTEC Summit 2027?" — used at the bottom of /about and /companies.
export default function JoinCta() {
  return (
    <section aria-labelledby="join-title" className={`${CONTAINER} ${SECTION}`}>
      <div className="liquid-glass flex flex-col items-start gap-8 rounded-[24px] p-6 sm:p-10">
        <h2 id="join-title" className="text-[clamp(1.8rem,3.4vw,2.6rem)] font-light leading-tight">
          Want to be part of NORSTEC Summit 2027?
        </h2>
        <GlassButton href="/#contact">Contact us</GlassButton>
      </div>
    </section>
  );
}
