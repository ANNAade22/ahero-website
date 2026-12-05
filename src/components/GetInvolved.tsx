import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { DonateForm } from "@/components/forms/DonateForm";
import { donateSupports, partnerTypes, volunteerRoles } from "@/lib/content";

export function GetInvolved() {
  return (
    <section className="section-pad paper-grain pt-28 md:pt-32" aria-labelledby="involved-heading">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <p className="gold-rule">Get Involved</p>
          <h1
            id="involved-heading"
            className="mt-4 max-w-3xl font-serif text-4xl leading-tight text-navy md:text-5xl"
          >
            Your support helps women rise.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-muted md:text-lg">
            When you support AHERO, you help women and girls access education,
            technology, employment pathways, legal awareness, health resources,
            entrepreneurship support, and leadership opportunities.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <div
              id="donate"
              className="relative scroll-mt-28 overflow-hidden rounded-2xl border border-line bg-white p-7 shadow-[0_30px_60px_-34px_rgba(7,21,38,0.35)] md:p-9"
            >
              <div
                aria-hidden
                className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-gold via-gold-soft to-teal"
              />
              <h2 className="font-serif text-3xl text-navy">Donate</h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted md:text-base">
                Your gift helps AHERO provide practical programs for women and
                girls who need opportunity, support, and access.
              </p>
              <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                {donateSupports.map((item) => (
                  <li key={item} className="text-sm text-ink-muted">
                    • {item}
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <DonateForm />
              </div>
            </div>
          </Reveal>

          <div className="space-y-8">
            <Reveal delay={0.08}>
              <div id="volunteer" className="scroll-mt-28 border border-line bg-white p-7 md:p-8">
                <h2 className="font-serif text-2xl text-navy">Volunteer</h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  Share time, professional skills, mentorship, and community
                  support.
                </p>
                <ul className="mt-5 space-y-2">
                  {volunteerRoles.map((role) => (
                    <li
                      key={role}
                      className="border-b border-line pb-2 text-sm text-ink-muted"
                    >
                      {role}
                    </li>
                  ))}
                </ul>
                <Link href="/#contact" className="btn-outline mt-6">
                  Become a Volunteer
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="bg-navy p-7 text-white md:p-8">
                <h2 className="font-serif text-2xl">Partner With Us</h2>
                <p className="mt-3 text-sm leading-relaxed text-white/75">
                  AHERO welcomes partnerships with organizations that believe in
                  women&apos;s empowerment, equity, digital inclusion, and
                  community transformation.
                </p>
                <ul className="mt-5 columns-1 gap-x-8 space-y-2 text-sm text-white/85 sm:columns-2">
                  {partnerTypes.map((type) => (
                    <li key={type} className="break-inside-avoid">
                      {type}
                    </li>
                  ))}
                </ul>
                <Link href="/funders" className="btn-gold mt-7">
                  Start a Partnership
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
