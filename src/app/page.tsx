import { AboutTeaser } from "@/components/AboutTeaser";
import { ContactStrip } from "@/components/ContactStrip";
import { FundersTeaser } from "@/components/FundersTeaser";
import { GetInvolvedTeaser } from "@/components/GetInvolvedTeaser";
import { Hero } from "@/components/Hero";
import { ImpactTeaser } from "@/components/ImpactTeaser";
import { ProgramsTeaser } from "@/components/ProgramsTeaser";
import { WhyAhero } from "@/components/WhyAhero";

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <WhyAhero />
      <AboutTeaser />
      <ProgramsTeaser />
      <ImpactTeaser />
      <GetInvolvedTeaser />
      <FundersTeaser />
      <ContactStrip />
    </main>
  );
}
