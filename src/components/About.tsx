import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { org, values, whoWeServe } from "@/lib/content";

export function About() {
  return (
    <section className="section-pad bg-white pt-28 md:pt-32" aria-labelledby="about-heading">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <p className="gold-rule">About Us</p>
          <h1
            id="about-heading"
            className="mt-4 max-w-3xl font-serif text-4xl leading-tight text-navy md:text-5xl"
          >
            Founded by immigrant women. Built for community impact.
          </h1>
        </Reveal>

        <div className="mt-12 grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <figure className="relative">
              <div
                aria-hidden
                className="absolute -top-3 -left-3 h-24 w-24 border-t-2 border-l-2 border-gold md:-top-4 md:-left-4"
              />
              <div
                aria-hidden
                className="absolute -right-3 -bottom-3 h-24 w-24 border-r-2 border-b-2 border-teal/50 md:-right-4 md:-bottom-4"
              />
              <div className="relative aspect-[4/5] overflow-hidden bg-paper shadow-[0_24px_60px_-28px_rgba(7,21,38,0.45)]">
                <Image
                  src="/founders/founder-portrait.jpg"
                  alt={`${org.founders[0]} and ${org.founders[1]}, founders of AHERO`}
                  fill
                  priority
                  className="object-cover object-[center_18%]"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-deep via-navy-deep/70 to-transparent px-6 pt-24 pb-6 text-white">
                  <p className="font-serif text-xl leading-snug md:text-2xl">
                    {org.founders[0]}
                    <span className="mx-2 text-gold-soft">&</span>
                    {org.founders[1]}
                  </p>
                  <p className="mt-1.5 text-xs font-semibold tracking-[0.16em] text-white/70 uppercase">
                    Founders
                  </p>
                </div>
              </div>
            </figure>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="prose-ahero space-y-5 text-base md:text-lg">
              <p>
                {org.name} is a Minnesota-based nonprofit organization dedicated
                to advancing the rights, dignity, safety, education, health, and
                economic empowerment of women and girls.
              </p>
              <p>
                Founded by two immigrant young women, {org.founders[0]} and{" "}
                {org.founders[1]}, AHERO was born from lived experience,
                community need, and a deep commitment to helping women overcome
                barriers and access opportunity.
              </p>
              <p>
                AHERO began with a simple but powerful belief: women deserve
                more than hope — they deserve access, tools, protection,
                opportunity, and a community that believes in their potential.
              </p>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              <div className="border-l-2 border-gold pl-5">
                <h2 className="text-sm font-semibold tracking-[0.14em] text-teal uppercase">
                  Mission
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted md:text-base">
                  To empower women and girls through rights-based advocacy, AI
                  and digital literacy, economic opportunity, legal awareness,
                  health education, and community support so they can live
                  safely, independently, and with dignity.
                </p>
              </div>
              <div className="border-l-2 border-teal pl-5">
                <h2 className="text-sm font-semibold tracking-[0.14em] text-teal uppercase">
                  Vision
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted md:text-base">
                  A future where every woman and girl has the rights, resources,
                  digital skills, confidence, and support needed to thrive,
                  lead, and contribute meaningfully to her community.
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-14">
          <h2 className="font-serif text-2xl text-navy md:text-3xl">Who we serve</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {whoWeServe.map((item) => (
              <li
                key={item}
                className="border-b border-line pb-3 text-sm text-ink-muted md:text-base"
              >
                {item}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="mt-14">
          <h2 className="font-serif text-2xl text-navy md:text-3xl">Our values</h2>
          <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-4">
            {values.map((value) => (
              <li
                key={value}
                className="border-b border-gold/50 pb-1 font-medium text-navy"
              >
                {value}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="mt-12 flex flex-wrap gap-3">
          <Link href="/programs" className="btn-primary">
            Explore programs
          </Link>
          <Link href="/get-involved" className="btn-outline">
            Get involved
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
