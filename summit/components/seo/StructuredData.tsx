import { FAQ, VIDEO } from "@/content/summit";
import { SITE_URL } from "@/config/summit";
import { SITE_DESCRIPTION, SOCIAL_LINKS, SUMMIT_EMAIL } from "@/config/seo";
import { plainText } from "@/components/ui/RichText";

// schema.org data for Google: the event itself (date, venue, organizer),
// the Summit as an organization, and the FAQ.
const event = {
  "@context": "https://schema.org",
  "@type": "Event",
  name: "NORSTEC Summit 2027",
  description: SITE_DESCRIPTION,
  url: SITE_URL,
  image: [`${SITE_URL}/opengraph-image`, `${SITE_URL}${VIDEO.poster ?? ""}`],
  startDate: "2027-03-11",
  endDate: "2027-03-11",
  eventStatus: "https://schema.org/EventScheduled",
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  inLanguage: "en",
  location: {
    "@type": "Place",
    name: "Trondheim Spektrum",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Klostergata 90",
      postalCode: "7030",
      addressLocality: "Trondheim",
      addressCountry: "NO",
    },
  },
  organizer: {
    "@type": "Organization",
    name: "NORSTEC",
    url: "https://norstec.no",
    email: SUMMIT_EMAIL,
  },
};

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "NORSTEC Summit",
  url: SITE_URL,
  logo: `${SITE_URL}/web-app-manifest-512x512.png`,
  email: SUMMIT_EMAIL,
  sameAs: [SOCIAL_LINKS.instagram, SOCIAL_LINKS.linkedin],
  parentOrganization: { "@type": "Organization", name: "NORSTEC", url: "https://norstec.no" },
};

const faq = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: plainText(item.answer.join(" ")) },
  })),
};

export default function StructuredData() {
  return (
    <>
      {[event, organization, faq].map((data) => (
        <script
          key={data["@type"]}
          type="application/ld+json"
          // JSON-LD must be inline; "<" is escaped so content can't close the tag.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
        />
      ))}
    </>
  );
}
