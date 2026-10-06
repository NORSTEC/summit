import ContactForm from "@/components/contact/ContactForm";

export default function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative scroll-mt-8 font-sans text-paper"
    >
      <div className="mx-auto grid w-full max-w-[1160px] gap-10 px-[clamp(20px,4vw,40px)] pb-24 pt-12 md:grid-cols-[0.85fr_1.15fr] md:gap-16 md:pb-32 md:pt-20">
        <div>
          <h2
            id="contact-title"
            className="text-[clamp(2.5rem,5vw,4.5rem)] font-light leading-[1.05]"
          >
            Contact us
          </h2>
          <p className="mt-6 max-w-[35ch] text-lg leading-relaxed text-paper/80">
            Interested in SUMMIT? Tell us about your company and what you have in mind.
          </p>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
