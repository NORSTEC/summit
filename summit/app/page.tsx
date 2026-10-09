import Hero from "@/components/landing/Hero";
import SummitVideo from "@/components/video/SummitVideo";
import SiteMenu from "@/components/menu/SiteMenu";
import TeamSection from "@/components/team/TeamSection";
import Faq from "@/components/faq/Faq";
import ContactSection from "@/components/contact/ContactSection";
import { SECTION } from "@/components/ui/layout";
import StructuredData from "@/components/seo/StructuredData";

export default function Home() {
  return (
    <main>
      <StructuredData />
      <Hero />
      <SummitVideo />
      <div className={`hidden md:block ${SECTION}`}>
        <div id="menu" className="scroll-mt-[clamp(24px,6vh,64px)]">
          <SiteMenu />
        </div>
      </div>
      <TeamSection />
      <Faq />
      <ContactSection />
    </main>
  );
}
