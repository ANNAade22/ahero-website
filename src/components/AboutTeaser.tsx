import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { org } from "@/lib/content";

export function AboutTeaser() {
  return (
    <section className="section-pad bg-white" aria-labelledby="about-teaser-heading">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 md:grid-cols-[0.9fr_1.1fr] md:gap-14 md:px-8">
        <Reveal>
          <figure className="relative">
            <div
              aria-hidden
              className="absolute -top-3 -left-3 h-20 w-20 border-t-2 border-l-2 border-gold md:-top-4 md:-left-4"
            />
            <div
              aria-hidden
              className="absolute -right-3 -bottom-3 h-20 w-20 border-r-2 border-b-2 border-teal/50 md:-right-4 md:-bottom-4"
            />
            <div className="relative aspect-[4/5] overflow-hidden bg-paper shadow-[0_24px_60px_-28px_rgba(7,21,38,0.45)]">
              <Image
                src="/founders/founder-portrait.jpg"
                alt={`${org.founders[0]} and ${org.founders[1]}, founders of AHERO`}
                fill
                className="object-cover object-[center_18%]"
                sizes="(max-width: 768px) 100vw, 40vw"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-deep via-navy-deep/70 to-transparent px-6 pt-20 pb-5 text-white">
                <p className="font-serif text-xl leading-snug">
                  {org.founders[0]}
                  <span className="mx-2 text-gold-soft">&</span>
                  {org.founders[1]}
                </p>
                <p className="mt-1 text-xs font-semibold tracking-[0.16em] text-white/70 uppercase">
                  Founders
                </p>
              </div>
            </div>
          </figure>
        </Reveal>

        <Reveal delay={0.08}>
          <p className="gold-rule">About</p>
          <h2
            id="about-teaser-heading"
            className="mt-4 font-serif text-4xl leading-tight text-navy md:text-5xl"
          >
            Founded by immigrant women. Built for community impact.
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-muted md:text-lg">
            {org.founders[0]} and {org.founders[1]} created AHERO from lived
            experience — so women and girls do not have to navigate systems,
            opportunity, and safety alone.
          </p>
          <Link href="/about" className="btn-primary mt-8">
            Meet AHERO
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
