import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { whoWeServeHighlight } from "@/lib/content";

export function WhyAhero() {
  return (
    <section className="section-pad paper-grain" aria-labelledby="why-heading">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          <Reveal>
            <p className="gold-rule">Why AHERO Matters</p>
            <h2
              id="why-heading"
              className="mt-4 font-serif text-4xl leading-tight text-navy md:text-5xl"
            >
              From barriers to breakthrough.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-muted md:text-lg">
              Women and girls still face connected barriers in technology,
              work, rights, health, and safety — especially immigrant and
              underserved communities. AHERO was built to close those gaps with
              practical training, trusted navigation, and community-centered
              support.
            </p>
            <p className="mt-6 font-serif text-2xl text-teal md:text-3xl">
              We do not simply serve women. We help women lead.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="bg-navy px-7 py-8 text-white md:px-8">
              <h3 className="font-serif text-2xl">Who we stand with</h3>
              <ul className="mt-5 space-y-3">
                {whoWeServeHighlight.map((item) => (
                  <li key={item} className="flex gap-3 text-sm text-white/90">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/about"
                className="mt-7 inline-flex text-sm font-semibold text-gold-soft underline underline-offset-4"
              >
                Read our full story
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
