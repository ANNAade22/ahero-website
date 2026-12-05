import { Reveal } from "@/components/Reveal";
import { SafeEmail } from "@/components/SafeEmail";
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
            Prefer the form — it keeps spam bots away. You can also call or
            reveal our email if you need it.
          </p>
          <ul className="mt-8 space-y-3 text-base text-navy">
            <li>
              <SafeEmail className="underline decoration-gold/60 underline-offset-4" />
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
          <div className="relative overflow-hidden rounded-2xl border border-line bg-white p-7 shadow-[0_30px_60px_-34px_rgba(7,21,38,0.35)] md:p-9">
            <div
              aria-hidden
              className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-gold via-gold-soft to-teal"
            />
            <h3 className="font-serif text-2xl text-navy">Send a message</h3>
            <div className="mt-7">
              <ContactForm />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
