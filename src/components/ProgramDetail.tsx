import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import type { Program } from "@/lib/content";
import { programs } from "@/lib/content";

type ProgramDetailProps = {
  program: Program;
};

export function ProgramDetail({ program }: ProgramDetailProps) {
  const index = programs.findIndex((item) => item.id === program.id);
  const prev = index > 0 ? programs[index - 1] : null;
  const next = index < programs.length - 1 ? programs[index + 1] : null;
  const featured = "featured" in program && program.featured;

  return (
    <article className="bg-ivory pt-28 md:pt-32">
      <div className="border-b border-line bg-navy text-white">
        <div className="mx-auto max-w-6xl px-5 py-12 md:px-8 md:py-16">
          <Reveal>
            <p className="text-xs font-semibold tracking-[0.16em] text-gold uppercase">
              <Link href="/programs" className="hover:text-gold-soft">
                Programs
              </Link>
              <span className="mx-2 text-white/40">/</span>
              {featured ? "Flagship" : `Program ${String(index + 1).padStart(2, "0")}`}
            </p>
            <h1 className="mt-4 max-w-4xl font-serif text-4xl leading-tight md:text-5xl">
              {program.title}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/80 md:text-lg">
              {program.summary}
            </p>
          </Reveal>
        </div>
      </div>

      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.1fr_0.9fr] md:gap-14 md:px-8 md:py-16">
        <Reveal>
          <h2 className="font-serif text-3xl text-navy">What we offer</h2>
          <ul className="mt-6 space-y-4">
            {program.offerings.map((item) => (
              <li
                key={item}
                className="flex gap-4 border-b border-line pb-4 text-base leading-snug text-ink-muted"
              >
                <span className="mt-2 h-px w-6 shrink-0 bg-gold" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="border border-line bg-white p-7 md:p-8">
            <h2 className="text-sm font-semibold tracking-[0.14em] text-teal uppercase">
              Program goal
            </h2>
            <p className="mt-4 font-serif text-2xl leading-snug text-navy">
              {program.goal}
            </p>
            <div className="mt-8 space-y-3 border-t border-line pt-8">
              <Link href="/get-involved" className="btn-primary w-full">
                Support this program
              </Link>
              <Link href="/#contact" className="btn-outline w-full">
                Ask about participation
              </Link>
              <Link
                href="/programs"
                className="block text-center text-sm font-semibold text-navy underline decoration-gold/70 underline-offset-4"
              >
                Back to all programs
              </Link>
            </div>
          </div>
        </Reveal>
      </div>

      <div className="border-t border-line bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 md:flex-row md:items-center md:justify-between md:px-8">
          {prev ? (
            <Link href={`/programs/${prev.id}`} className="group max-w-md">
              <p className="text-xs font-semibold tracking-[0.12em] text-teal uppercase">
                Previous
              </p>
              <p className="mt-1 font-serif text-lg text-navy group-hover:text-teal">
                {prev.title}
              </p>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link href={`/programs/${next.id}`} className="group max-w-md md:text-right">
              <p className="text-xs font-semibold tracking-[0.12em] text-teal uppercase">
                Next
              </p>
              <p className="mt-1 font-serif text-lg text-navy group-hover:text-teal">
                {next.title}
              </p>
            </Link>
          ) : null}
        </div>
      </div>
    </article>
  );
}
