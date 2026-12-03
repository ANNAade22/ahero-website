import { Reveal } from "@/components/Reveal";
import { ContactForm } from "@/components/forms/ContactForm";
import { org } from "@/lib/content";

export function ContactStrip() {
  return (
    <section id="contact" className="section-pad bg-ivory" aria-labelledby="contact-heading">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14 md:px-8">
        <Reveal>
          <p className="gold-rule">Contact</p>
          <h2
            id="contact-heading"
            className="mt-4 font-serif text-4xl leading-tight text-navy md:text-5xl"
          >
            Let&apos;s talk.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-muted">
            Reach AHERO for programs, partnerships, volunteering, or support.
          </p>
          <ul className="mt-8 space-y-3 text-base text-navy">
            <li>
              <a
                href={`mailto:${org.email}`}
                className="underline decoration-gold/60 underline-offset-4"
              >
                {org.email}
              </a>
            </li>
            <li>
              <a
                href={`tel:${org.phoneHref}`}
                className="underline decoration-gold/60 underline-offset-4"
              >
                {org.phoneDisplay}
              </a>
            </li>
            <li className="text-ink-muted">{org.address}</li>
          </ul>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="border border-line bg-white p-7 md:p-9">
            <h3 className="font-serif text-2xl text-navy">Send a message</h3>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
