import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { impactThemes } from "@/lib/content";

export function ImpactTeaser() {
  return (
    <section className="section-pad bg-navy text-white" aria-labelledby="impact-heading">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <p className="gold-rule text-gold-soft">Impact</p>
          <h2
            id="impact-heading"
            className="mt-4 max-w-3xl font-serif text-4xl leading-tight md:text-5xl"
          >
            Change measured in confidence, access, and opportunity.
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/75 md:text-lg">
            AHERO is building a practical model for women&apos;s empowerment in
            Minnesota. As programs launch, we will publish documented outcomes —
            not estimates.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {impactThemes.map((theme, index) => (
            <Reveal key={theme.title} delay={index * 0.06}>
              <div className="border border-white/15 bg-white/5 px-6 py-7">
                <p className="font-serif text-2xl text-gold-soft">{theme.title}</p>
                <p className="mt-3 text-sm leading-relaxed text-white/80">
                  {theme.copy}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 flex flex-wrap gap-3">
          <Link href="/get-involved" className="btn-gold">
            Support the next workshop
          </Link>
          <Link href="/funders" className="btn-secondary">
            Partner with AHERO
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
