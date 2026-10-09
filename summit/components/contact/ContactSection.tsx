import ContactForm from "@/components/contact/ContactForm";
import { BODY, CONTAINER, H2, PAGE_END, SECTION } from "@/components/ui/layout";

export default function ContactSection() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative scroll-mt-0 font-sans text-paper">
      <div className={`${CONTAINER} ${SECTION} ${PAGE_END}`}>
        <h2 id="contact-title" className={H2}>
          Contact us
        </h2>
        <p className={`mt-6 ${BODY}`}>
          Interested in SUMMIT? Tell us about your company and what you have in mind.
        </p>
        <div className="mt-10">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
