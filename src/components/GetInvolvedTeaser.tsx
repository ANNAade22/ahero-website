import Link from "next/link";
import { Reveal } from "@/components/Reveal";

const actions = [
  {
    title: "Donate",
    copy: "Fuel workshops, materials, and pathways for women and girls.",
    href: "/get-involved#donate",
    cta: "Send a support inquiry",
  },
  {
    title: "Volunteer",
    copy: "Share mentorship, coaching, translation, or professional skills.",
    href: "/get-involved#volunteer",
    cta: "Explore volunteer roles",
  },
  {
    title: "Partner",
    copy: "Build referral, school, workforce, or funding partnerships with us.",
    href: "/funders",
    cta: "Start a partnership",
  },
] as const;

export function GetInvolvedTeaser() {
  return (
    <section className="section-pad paper-grain" aria-labelledby="involved-teaser-heading">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <p className="gold-rule">Get Involved</p>
          <h2
            id="involved-teaser-heading"
            className="mt-4 max-w-3xl font-serif text-4xl leading-tight text-navy md:text-5xl"
          >
            Your support helps women rise.
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-muted md:text-lg">
            Choose how you want to stand with AHERO — as a donor, volunteer, or
            institutional partner.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {actions.map((action, index) => (
            <Reveal key={action.title} delay={index * 0.05}>
              <Link
                href={action.href}
                className="group flex h-full flex-col border border-line bg-white px-6 py-7 transition-colors hover:border-navy/30"
              >
                <h3 className="font-serif text-2xl text-navy group-hover:text-teal">
                  {action.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-muted">
                  {action.copy}
                </p>
                <span className="mt-6 text-sm font-semibold text-navy underline decoration-gold/70 underline-offset-4">
                  {action.cta}
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
