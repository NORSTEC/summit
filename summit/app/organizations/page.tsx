import type { Metadata } from "next";
import { pageMetadata } from "@/config/seo";
import SubpageHeader from "@/components/layout/SubpageHeader";
import PageIntro from "@/components/layout/PageIntro";
import LogoGrid from "@/components/logos/LogoGrid";
import { ORGANIZATIONS } from "@/content/summit";
import { CONTAINER, PAGE_END } from "@/components/ui/layout";

const title = "Organizations | NORSTEC Summit 2027";
const description =
  "The nine technical student organizations in NORSTEC – building rockets, satellites and space technology across Norway.";

export const metadata: Metadata = pageMetadata({ title, description, path: "/organizations" });

export default function OrganizationsPage() {
  return (
    <main className={`font-sans text-paper ${PAGE_END}`}>
      <SubpageHeader active="/organizations" />

      <PageIntro label="Organizations" title="Technical organizations">
        <p>
          From Tromsø in the north to Stavanger in the south, student communities are developing rockets,
          satellites, and cutting-edge space technology at a world-class level. More than 500 students are
          organized across nine technical organizations, now united under NORSTEC.
        </p>
        <p>NORSTEC Summit is their meeting place – and a chance to show what the next generation can create.</p>
      </PageIntro>

      <section aria-label="Organizations in NORSTEC" className={`${CONTAINER} mt-10`}>
        <LogoGrid logos={ORGANIZATIONS} />
      </section>
    </main>
  );
}
