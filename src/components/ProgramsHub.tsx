import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { programs } from "@/lib/content";

export function ProgramsHub() {
  return (
    <section className="section-pad bg-ivory pt-28 md:pt-32" aria-labelledby="programs-hub-heading">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <p className="gold-rule">Our Programs</p>
          <h1
            id="programs-hub-heading"
            className="mt-4 max-w-3xl font-serif text-4xl leading-tight text-navy md:text-5xl"
          >
            Nine pathways for dignity, skills, and opportunity.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-muted md:text-lg">
            Explore AHERO&apos;s full program portfolio. Each pathway is designed
            for practical community use — with clear goals, trusted support, and
            room to grow through partnerships and funding.
          </p>
        </Reveal>

        <div className="mt-14 space-y-5">
          {programs.map((program, index) => {
            const featured = "featured" in program && program.featured;
            return (
              <Reveal key={program.id} delay={index * 0.03}>
                <Link
                  href={`/programs/${program.id}`}
                  className={`group grid overflow-hidden border transition-colors md:grid-cols-12 ${
                    featured
                      ? "border-navy bg-navy text-white hover:bg-navy-deep"
                      : "border-line bg-white hover:border-navy/25"
                  }`}
                >
                  <div
                    className={`px-6 py-7 md:col-span-4 md:px-8 ${
                      featured ? "" : "bg-paper"
                    }`}
                  >
                    <p
                      className={`text-xs font-semibold tracking-[0.14em] uppercase ${
                        featured ? "text-gold" : "text-teal"
                      }`}
                    >
                      {featured
                        ? "Flagship"
                        : `Program ${String(index + 1).padStart(2, "0")}`}
                    </p>
                    <h2
                      className={`mt-3 font-serif text-2xl leading-snug md:text-[1.65rem] ${
                        featured ? "text-white" : "text-navy"
                      }`}
                    >
                      {program.title}
                    </h2>
                  </div>
                  <div className="flex flex-col justify-between gap-4 px-6 py-7 md:col-span-8 md:px-8 md:flex-row md:items-end">
                    <p
                      className={`max-w-2xl text-sm leading-relaxed md:text-base ${
                        featured ? "text-white/80" : "text-ink-muted"
                      }`}
                    >
                      {program.summary}
                    </p>
                    <span
                      className={`shrink-0 text-sm font-semibold underline underline-offset-4 ${
                        featured
                          ? "text-gold-soft decoration-gold/60"
                          : "text-navy decoration-gold/70"
                      }`}
                    >
                      View details
                    </span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-12 border border-line bg-white px-6 py-8 md:px-8">
          <h2 className="font-serif text-2xl text-navy">Ready to support a pathway?</h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted md:text-base">
            Sponsor a workshop series, fund a cohort, volunteer your skills, or
            partner with AHERO to reach more women and girls in Minnesota.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/get-involved" className="btn-primary">
              Get Involved
            </Link>
            <Link href="/#contact" className="btn-outline">
              Contact Us
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
