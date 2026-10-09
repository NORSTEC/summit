import Link from "next/link";
import { FOOTER, HOME_ITEM, MENU_ITEMS } from "@/content/summit";
import { SUMMIT_DATE_LABEL } from "@/config/summit";
import { CONTAINER } from "@/components/ui/layout";
import CreditsDialog from "@/components/footer/CreditsDialog";
import Dot from "@/components/ui/Dot";

const HEADING = "text-sm font-extralight text-paper/60";
const LINK = "contact-link w-fit text-base font-extralight text-paper/90 transition-colors";

export default function Footer() {
  const pages = [HOME_ITEM, ...MENU_ITEMS, { label: "Contact us", href: "/#contact" }];

  return (
    <footer className="relative border-t border-faint font-sans text-paper">
      <div className={`${CONTAINER} pb-10 pt-[clamp(56px,9vh,96px)]`}>
        <p className="text-[clamp(2.4rem,7vw,5rem)] font-extralight uppercase leading-[0.95] tracking-[0.01em]">
          Summit <span className="text-dim">2027</span>
        </p>
        <p className="mt-4 text-lg font-extralight text-paper/80">
          {SUMMIT_DATE_LABEL}
          <Dot />
          Trondheim Spektrum
        </p>

        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <nav aria-label="Footer">
            <h2 className={HEADING}>Pages</h2>
            <ul className="mt-4 flex flex-col gap-2">
              {pages.map((page) => (
                <li key={page.href}>
                  <Link href={page.href} className={LINK}>
                    {page.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className={HEADING}>Contact</h2>
            <ul className="mt-4 flex flex-col gap-2">
              {FOOTER.contact.map((item) => (
                <li key={item.email} className="flex flex-col">
                  <a href={`mailto:${item.email}`} className={LINK}>
                    {item.email}
                  </a>
                  <span className="text-sm font-extralight text-paper/50">{item.label}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className={HEADING}>Follow us</h2>
            <ul className="mt-4 flex flex-col gap-2">
              {FOOTER.social.map((item) => (
                <li key={item.href}>
                  <a href={item.href} target="_blank" rel="noopener noreferrer" className={LINK}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className={HEADING}>More</h2>
            <ul className="mt-4 flex flex-col gap-2">
              {FOOTER.more.map((item) => (
                <li key={item.href}>
                  <a href={item.href} target="_blank" rel="noopener noreferrer" className={LINK}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm font-extralight text-paper/70">
            © {new Date().getFullYear()} {FOOTER.orgName}
            <Dot className="mx-2" />
            Org. nr. {FOOTER.orgNumber}
          </p>
          <CreditsDialog />
        </div>
      </div>
    </footer>
  );
}
