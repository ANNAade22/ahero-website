import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { org } from "@/lib/content";

export function AboutTeaser() {
  return (
    <section className="section-pad bg-white" aria-labelledby="about-teaser-heading">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 md:grid-cols-[0.9fr_1.1fr] md:gap-14 md:px-8">
        <Reveal>
          <div className="relative aspect-[4/5] overflow-hidden bg-paper">
            <Image
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1200&q=80"
              alt="Portrait placeholder for AHERO founders — replace with founder photos when available"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 40vw"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-deep/90 to-transparent p-6 text-white">
              <p className="font-serif text-xl">
                {org.founders[0]} & {org.founders[1]}
              </p>
              <p className="mt-1 text-sm text-white/75">Founders</p>
            </div>
          </div>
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
