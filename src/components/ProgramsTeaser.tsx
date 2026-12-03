import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { getProgramTeasers } from "@/lib/content";

export function ProgramsTeaser() {
  const teasers = getProgramTeasers();

  return (
    <section id="programs" className="section-pad bg-ivory" aria-labelledby="programs-heading">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <p className="gold-rule">Programs</p>
          <h2
            id="programs-heading"
            className="mt-4 max-w-3xl font-serif text-4xl leading-tight text-navy md:text-5xl"
          >
            Practical pathways for rights, skills, and opportunity.
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-muted md:text-lg">
            AHERO combines human-centered support with modern tools so women and
            girls can learn, work, lead, and navigate systems with confidence.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {teasers.map((program, index) => (
            <Reveal key={program.id} delay={index * 0.05}>
              <Link
                href={`/programs/${program.id}`}
                className="group block h-full border border-line bg-white px-6 py-7 transition-colors hover:border-navy/30 md:px-7"
              >
                <p className="text-xs font-semibold tracking-[0.14em] text-teal uppercase">
                  Pillar {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-3 font-serif text-2xl leading-snug text-navy transition-colors group-hover:text-teal">
                  {program.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  {program.summary}
                </p>
                <span className="mt-5 inline-flex text-sm font-semibold text-navy underline decoration-gold/70 underline-offset-4">
                  Learn more
                </span>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10">
          <Link href="/programs" className="btn-primary">
            Explore all programs
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
