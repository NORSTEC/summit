import SiteMenu from "@/components/menu/SiteMenu";
import GlassButton from "@/components/buttons/GlassButton";
import { CONTAINER } from "@/components/ui/layout";

// Top of /about, /companies and /organizations: contact button, then the big menu
// (with "Summit 2027" leading home) with the current page marked.
export default function SubpageHeader({ active }: { active: string }) {
  return (
    <header className="font-sans text-paper">
      <div className={`${CONTAINER} flex justify-end pt-[clamp(20px,4vh,36px)]`}>
        <GlassButton href="/#contact">Contact us</GlassButton>
      </div>
      <div className="pt-[clamp(24px,5vh,56px)]">
        <SiteMenu active={active} includeHome />
      </div>
    </header>
  );
}
