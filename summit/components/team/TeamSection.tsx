import { TEAM } from "@/content/summit";
import { BODY, CONTAINER, H2, SECTION } from "@/components/ui/layout";
import TeamCarousel from "@/components/team/TeamCarousel";

export default function TeamSection() {
  return (
    <section aria-labelledby="team-title" className={`relative font-sans text-paper ${SECTION}`}>
      <div className={CONTAINER}>
        <h2 id="team-title" className={H2}>
          Team NORSTEC Summit 2027
        </h2>
        <p className={`mt-6 ${BODY}`}>
          The NORSTEC Summit team is dedicated to organizing and executing our annual summit, which brings
          together space enthusiasts, professionals, and students from across Norway.
        </p>
      </div>
      <div className="mt-10">
        <TeamCarousel members={TEAM} />
      </div>
    </section>
  );
}
