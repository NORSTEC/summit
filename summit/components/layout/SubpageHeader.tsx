import SiteMenu from "@/components/menu/SiteMenu";
import GlassButton from "@/components/buttons/GlassButton";
import { CONTAINER } from "@/components/ui/layout";

// Top of /about, /companies and /organizations (from md up — phones use the
// hamburger menu): contact button, then the big menu
// with "Summit 2027" (→ front page) first and the current page marked.
export default function SubpageHeader({ active }: { active: string }) {
  return (
    <header className="font-sans text-paper">
      <div className={`${CONTAINER} hidden justify-end pt-[clamp(20px,4vh,36px)] md:flex`}>
        <GlassButton href="/#contact">Contact us</GlassButton>
      </div>
      <div className="hidden pt-[clamp(24px,5vh,56px)] md:block">
        <SiteMenu active={active} includeHome />
      </div>
    </header>
  );
}
