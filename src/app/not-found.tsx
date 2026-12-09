import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pagina niet gevonden",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main className="page-intro">
      <div className="page-intro-inner">
        <p className="eyebrow">404</p>
        <h1 className="heading-2 text-fade">Deze pagina bestaat niet.</h1>
        <p className="body-2 muted measure">
          De link klopt niet, of de pagina is verplaatst. Ga terug naar de
          trainingen of vraag een proefles aan.
        </p>
        <div style={{ display: "flex", gap: 12, marginTop: 32, flexWrap: "wrap" }}>
          <Link href="/" className="btn btn-primary">
            Naar de homepagina
          </Link>
          <Link href="/trainingen" className="btn btn-secondary">
            Bekijk de planning
          </Link>
        </div>
      </div>
    </main>
  );
}
