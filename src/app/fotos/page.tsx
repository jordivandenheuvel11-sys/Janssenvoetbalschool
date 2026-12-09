import type { Metadata } from "next";
import PhotoGrid from "@/components/PhotoGrid";
import { TRAINING_PHOTOS } from "@/lib/photos";

export const metadata: Metadata = {
  title: "Foto's van de training",
  description:
    "Foto's van de trainingen van Janssen Voetbalschool op Sportpark Theo Lommen in Velden. Kleine groepjes, pionnen en de bal.",
  alternates: { canonical: "/fotos" },
  openGraph: {
    title: "Foto's van de training — Janssen Voetbalschool",
    description:
      "Trainingen op Sportpark Theo Lommen in Velden, in kleine groepjes.",
    url: "/fotos",
  },
};

export default function FotosPage() {
  return (
    <main>
      <header className="page-intro">
        <div className="page-intro-inner">
          <p className="eyebrow">Foto&apos;s</p>
          <h1 className="heading-2 text-fade">Op het veld in Velden.</h1>
          <p className="body-2 muted measure">
            Trainingen op Sportpark Theo Lommen. Kleine groepjes, pionnen en de bal.
          </p>
        </div>
      </header>
      <div className="container" style={{ paddingBottom: 96 }}>
        <PhotoGrid photos={TRAINING_PHOTOS} />
      </div>
    </main>
  );
}
