import type { Metadata } from "next";
import Link from "next/link";
import { BUSINESS, getFullAddressLine } from "@/lib/business";

export const metadata: Metadata = {
  title: "Voorwaarden",
  description: "Afspraken over training bij Janssen Voetbalschool in Velden.",
  alternates: { canonical: "/voorwaarden" },
};

export default function TermsPage() {
  return (
    <main>
      <header className="page-intro">
        <div className="page-intro-inner">
          <p className="eyebrow">Voorwaarden</p>
          <h1 className="heading-2 text-fade">Afspraken over de training.</h1>
        </div>
      </header>
      <article className="prose">
        <p>
          Training van {BUSINESS.name} vindt plaats op {getFullAddressLine()},
          tenzij {BUSINESS.trainerName} een ander moment of een andere zaal met
          je afspreekt. De Mini Voetbalschool is in de sportzaal.
        </p>
        <h2>Proefles en pakketten</h2>
        <p>
          De proefles is gratis. Daarna kies je een pakket. De prijzen staan op
          de pagina{" "}
          <Link href="/pakketten" className="text-link">
            pakketten
          </Link>
          .
        </p>
        <h2>Verzetten of stoppen</h2>
        <p>
          Wil je een les verzetten of stoppen met een pakket, dan spreek je dat
          rechtstreeks af met {BUSINESS.trainerName}. Mail{" "}
          <a className="text-link" href={`mailto:${BUSINESS.email}`}>
            {BUSINESS.email}
          </a>{" "}
          of bel{" "}
          <a className="text-link" href={`tel:${BUSINESS.telephone}`}>
            {BUSINESS.telephoneDisplay}
          </a>
          .
        </p>
        <h2>Aanwezigheid</h2>
        <p>
          Ouders blijven verantwoordelijk voor het brengen en ophalen van hun
          kind. Bij de Mini Voetbalschool doet een ouder mee.
        </p>
      </article>
    </main>
  );
}
