import { TEAM } from "@/content/summit";
import PageIntro from "@/components/layout/PageIntro";
import TeamCarousel from "@/components/team/TeamCarousel";

// Top of /about: page heading (h1), intro text and the endless team carousel.
export default function TeamSection() {
  return (
    <section className="relative font-sans text-paper">
      <PageIntro label="About us" title="Team NORSTEC Summit 2027">
        <p>
          The NORSTEC Summit team is dedicated to organizing and executing our annual summit, which brings
          together space enthusiasts, professionals, and students from across Norway.
        </p>
      </PageIntro>
      <div className="mt-10">
        <TeamCarousel members={TEAM} />
      </div>
    </section>
  );
}
