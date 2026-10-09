import type { Metadata } from "next";
import { pageMetadata } from "@/config/seo";
import SubpageHeader from "@/components/layout/SubpageHeader";
import PageIntro from "@/components/layout/PageIntro";
import LogoGrid from "@/components/logos/LogoGrid";
import JoinCta from "@/components/layout/JoinCta";
import { COMPANIES_2026 } from "@/content/summit";
import { CONTAINER, PAGE_END } from "@/components/ui/layout";

const title = "Companies | NORSTEC Summit 2027";
const description =
  "The companies and partners who made NORSTEC Summit 2026 possible – and how your company can be part of NORSTEC Summit 2027 at Trondheim Spektrum.";

export const metadata: Metadata = pageMetadata({ title, description, path: "/companies" });

export default function CompaniesPage() {
  return (
    <main className={`font-sans text-paper ${PAGE_END}`}>
      <SubpageHeader active="/companies" />

      <PageIntro label="Companies" title="The ones who made it possible">
        <p>
          NORSTEC Summit 2026 would not have happened without the companies and partners below. Thank you for
          believing in the next generation of space talent.
        </p>
      </PageIntro>

      <section aria-label="Companies and partners of NORSTEC Summit 2026" className={`${CONTAINER} mt-10`}>
        <LogoGrid logos={COMPANIES_2026} />
      </section>

      <JoinCta />
    </main>
  );
}
