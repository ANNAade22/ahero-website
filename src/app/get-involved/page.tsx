import type { Metadata } from "next";
import { GetInvolved } from "@/components/GetInvolved";

export const metadata: Metadata = {
  title: "Get Involved",
  description:
    "Donate, volunteer, or partner with AHERO to support women and girls through digital inclusion, rights education, workforce development, and community programs in Minnesota.",
};

export default function GetInvolvedPage() {
  return (
    <main id="main">
      <GetInvolved />
    </main>
  );
}
