import type { Metadata } from "next";
import { BUSINESS, getFullAddressLine } from "@/lib/business";

export const metadata: Metadata = {
  title: "Privacy",
  description: "Hoe Janssen Voetbalschool omgaat met gegevens uit het contactformulier.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <main>
      <header className="page-intro">
        <div className="page-intro-inner">
          <p className="eyebrow">Privacy</p>
          <h1 className="heading-2 text-fade">Wat we bewaren, en waarom.</h1>
        </div>
      </header>
      <article className="prose">
        <p>
          {BUSINESS.name} ({getFullAddressLine()}, KvK {BUSINESS.kvk}) verwerkt
          gegevens die je zelf meestuurt via het contactformulier, de proefles
          aanvraag of een inschrijving.
        </p>
        <h2>Welke gegevens</h2>
        <p>
          Naam, e-mailadres, telefoonnummer, onderwerp en je bericht. Bij een
          inschrijving ook het gekozen pakket. Die gegevens worden opgeslagen
          zodat {BUSINESS.trainerName} je aanvraag kan beantwoorden.
        </p>
        <h2>Hoe lang en met wie</h2>
        <p>
          De aanvraag blijft bewaard zolang die nodig is om je training te
          plannen of je vraag te beantwoorden. We verkopen de gegevens niet.
          Hosting en formulieropslag lopen via Vercel en Sanity.
        </p>
        <h2>Bezoekstatistieken</h2>
        <p>
          De site gebruikt Vercel Web Analytics voor paginabezoek. Die meting
          zet geen marketingcookies.
        </p>
        <h2>Verwijderen of een vraag</h2>
        <p>
          Wil je je gegevens inzien of laten verwijderen, mail{" "}
          <a className="text-link" href={`mailto:${BUSINESS.email}`}>
            {BUSINESS.email}
          </a>
          .
        </p>
      </article>
    </main>
  );
}
