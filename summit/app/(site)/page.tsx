import TeamSection from "@/components/team/TeamSection";
import Faq from "@/components/faq/Faq";
import StructuredData from "@/components/seo/StructuredData";

// Front page content under the menu (hero, video, menu and contact live in the layout).
export default function Home() {
  return (
    <>
      <StructuredData />
      <TeamSection />
      <Faq />
    </>
  );
}
