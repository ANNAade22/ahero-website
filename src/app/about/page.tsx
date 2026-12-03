import type { Metadata } from "next";
import { About } from "@/components/About";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about AHERO, a Minnesota nonprofit founded by immigrant young women to advance women's rights, dignity, opportunity, digital inclusion, and community empowerment.",
};

export default function AboutPage() {
  return (
    <main id="main">
      <About />
    </main>
  );
}
