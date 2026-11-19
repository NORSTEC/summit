import type { ReactNode } from "react";
import HeroArea from "@/components/layout/HeroArea";
import Hero from "@/components/landing/Hero";
import SummitVideo from "@/components/video/SummitVideo";
import DesktopMenu from "@/components/menu/DesktopMenu";
import ContactSection from "@/components/contact/ContactSection";
import { SECTION } from "@/components/ui/layout";

/**
 * Shared frame for every page. Hero, video, the big menu and the contact form stay
 * mounted when you switch page — only {children} (the content under the menu) changes,
 * and desktop menu links land on the new content. See template.tsx for the transition.
 */
export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <main className="font-sans text-paper">
      <HeroArea>
        <Hero />
        <SummitVideo />
      </HeroArea>

      {/* The big menu lives here from md up; phones use the hamburger menu. */}
      <div className={`hidden md:block ${SECTION}`}>
        <div id="menu" className="scroll-mt-[clamp(24px,6vh,64px)]">
          <DesktopMenu />
        </div>
      </div>

      {children}

      <ContactSection />
    </main>
  );
}
