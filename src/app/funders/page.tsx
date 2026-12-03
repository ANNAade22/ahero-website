import type { Metadata } from "next";
import { Funders } from "@/components/Funders";

export const metadata: Metadata = {
  title: "Donors & Funders",
  description:
    "Partner with AHERO to support women and girls through digital inclusion, rights education, workforce development, economic empowerment, and community-led programs in Minnesota.",
};

export default function FundersPage() {
  return (
    <main id="main">
      <Funders />
    </main>
  );
}
