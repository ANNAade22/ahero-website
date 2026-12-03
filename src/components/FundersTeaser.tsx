import Link from "next/link";
import { Reveal } from "@/components/Reveal";

export function FundersTeaser() {
  return (
    <section className="section-pad bg-white" aria-labelledby="funders-teaser-heading">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <div className="grid gap-8 border border-line bg-paper px-7 py-10 md:grid-cols-[1.3fr_0.7fr] md:items-end md:px-10 md:py-12">
            <div>
              <p className="gold-rule">Donors & Funders</p>
              <h2
                id="funders-teaser-heading"
                className="mt-4 font-serif text-4xl leading-tight text-navy md:text-5xl"
              >
                Invest in women. Strengthen communities.
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-muted md:text-lg">
                AHERO offers a practical, measurable model connecting rights
                education, digital inclusion, workforce readiness, and girls&apos;
                leadership — ready for mission-aligned investment.
              </p>
            </div>
            <div className="flex flex-col gap-3 md:items-end">
              <Link href="/funders" className="btn-primary">
                View funder brief
              </Link>
              <Link
                href="/#contact"
                className="text-sm font-semibold text-navy underline decoration-gold/70 underline-offset-4"
              >
                Request a briefing
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
