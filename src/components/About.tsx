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

        <div className="mt-12 grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
          <Reveal>
            <div className="relative aspect-[4/5] overflow-hidden bg-paper">
              <Image
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1200&q=80"
                alt="Portrait placeholder for AHERO founders — replace with founder photos when available"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 45vw"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-deep/90 to-transparent p-6 text-white">
                <p className="font-serif text-xl">
                  {org.founders[0]} & {org.founders[1]}
                </p>
                <p className="mt-1 text-sm text-white/75">Founders</p>
              </div>
            </div>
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
