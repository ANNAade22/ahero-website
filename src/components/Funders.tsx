import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { funderPriorities, fundingPackages } from "@/lib/content";

export function Funders() {
  return (
    <section className="section-pad bg-white pt-28 md:pt-32" aria-labelledby="funders-heading">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <p className="gold-rule">Donors & Funders</p>
          <h1
            id="funders-heading"
            className="mt-4 max-w-3xl font-serif text-4xl leading-tight text-navy md:text-5xl"
          >
            Invest in women. Expand opportunity. Strengthen communities.
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-ink-muted md:text-lg">
            AHERO is seeking mission-aligned funders and partners committed to
            women&apos;s empowerment, immigrant and refugee inclusion, digital
            equity, workforce development, health access, legal rights
            education, and community-led change.
          </p>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-ink-muted md:text-lg">
            Our integrated model combines rights advocacy, AI and digital
            inclusion, workforce development, economic empowerment, legal
            awareness, health education, immigrant and refugee support, girls&apos;
            leadership, and community-based service delivery.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <Reveal>
            <div className="h-full bg-paper px-7 py-8 md:px-8">
              <h2 className="font-serif text-2xl text-navy">
                Funder priorities AHERO aligns with
              </h2>
              <ul className="mt-6 flex flex-wrap gap-2">
                {funderPriorities.map((item) => (
                  <li
                    key={item}
                    className="border border-navy/15 bg-white px-3 py-2 text-sm text-navy"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="border border-line px-7 py-8 md:px-8">
              <h2 className="font-serif text-2xl text-navy">
                Suggested funding packages
              </h2>
              <p className="mt-3 text-sm text-ink-muted">
                Illustrative packages that can include program delivery,
                outreach, materials, evaluation, and funder reporting.
              </p>
              <ol className="mt-6 space-y-4">
                {fundingPackages.map((item, index) => (
                  <li key={item} className="flex gap-4 border-b border-line pb-4">
                    <span className="font-serif text-xl text-gold">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-sm leading-snug text-ink md:text-base">
                      {item}
                    </span>
                  </li>
                ))}
              </ol>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/#contact" className="btn-primary">
                  Request a Funder Briefing
                </Link>
                <Link href="/get-involved" className="btn-outline">
                  Sponsor a Program
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
