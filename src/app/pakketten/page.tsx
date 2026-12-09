import type { Metadata } from "next";
import PackagesSection from "@/components/PackagesSection";

export const metadata: Metadata = {
  title: "Pakketten en tarieven",
  description:
    "Bekijk de trainingspakketten van Janssen Voetbalschool in Velden: techniektraining, jaarpakket en twee op één. Tarieven voor jeugdspelers.",
  alternates: { canonical: "/pakketten" },
  openGraph: {
    title: "Pakketten en tarieven | Janssen Voetbalschool",
    description:
      "Trainingspakketten en tarieven voor individuele voetbaltraining in Velden, gemeente Venlo.",
    url: "/pakketten",
  },
};

export default function PakkettenPage() {
  return (
    <main>
      <PackagesSection headingOverride="Pakketten en tarieven" headingAs="h1" />
    </main>
  );
}
