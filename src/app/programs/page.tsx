import type { Metadata } from "next";
import { ProgramsHub } from "@/components/ProgramsHub";

export const metadata: Metadata = {
  title: "Programs",
  description:
    "Explore AHERO's programs in AI literacy, women's rights, workforce readiness, entrepreneurship, health education, legal navigation, digital safety, immigrant support, and girls' leadership.",
};

export default function ProgramsPage() {
  return (
    <main id="main">
      <ProgramsHub />
    </main>
  );
}
