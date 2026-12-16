import type { Metadata } from "next";
import Link from "next/link";
import FirstTrainingCta from "@/components/FirstTrainingCta";
import TrainersSection from "@/components/TrainersSection";
import { BUSINESS, getFullAddressLine, getMapsUrl } from "@/lib/business";
import { getSiteUrl } from "@/lib/site";

const siteUrl = getSiteUrl();
const omroepUrl =
  "https://omroepvenlo.nl/nieuws/artikel/jelte-janssen-19-heeft-zijn-eigen-voetbalschool";

export const metadata: Metadata = {
  title: "Over ons — Janssen Voetbalschool",
  description:
    "Over ons: Jelte Janssen, Rik en Wout van Janssen Voetbalschool. Individuele voetbaltraining in kleine groepjes in Velden en gemeente Venlo.",
  alternates: { canonical: "/over-ons" },
  openGraph: {
    title: "Over ons — Janssen Voetbalschool",
    description:
      "Het team van Janssen Voetbalschool: Jelte Janssen (eigenaar), Rik en Wout. Training in Velden, gemeente Venlo.",
    url: "/over-ons",
  },
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "SportsActivityLocation",
  "@id": `${siteUrl}/#business`,
  name: BUSINESS.name,
  url: siteUrl,
  telephone: BUSINESS.telephone,
  email: BUSINESS.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: BUSINESS.streetAddress,
    addressLocality: BUSINESS.addressLocality,
    addressRegion: BUSINESS.addressRegion,
    postalCode: BUSINESS.postalCode,
    addressCountry: BUSINESS.addressCountry,
  },
  employee: [
    {
      "@type": "Person",
      name: "Jelte Janssen",
      jobTitle: "Eigenaar & trainer",
      image: `${siteUrl}/trainers/jelte.webp`,
    },
    {
      "@type": "Person",
      name: "Rik",
      jobTitle: "Trainer",
      image: `${siteUrl}/trainers/rik.webp`,
    },
    {
      "@type": "Person",
      name: "Wout",
      jobTitle: "Trainer",
      image: `${siteUrl}/trainers/wout.webp`,
    },
  ],
};

export default function OverOnsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
      />
      <main style={{ backgroundColor: "var(--surface-primary)", color: "var(--text-primary)" }}>
        <TrainersSection
          eyebrow="Over ons"
          heading="Aangenaam"
          intro="Jelte, Rik en Wout. Het team achter de trainingen op Sportpark Theo Lommen."
          background="var(--surface-primary)"
          topPadding
          asPageTitle
        />

        <section className="section section-soft">
          <div className="container" style={{ maxWidth: 720 }}>
            <h2 className="heading-4" style={{ marginBottom: "var(--space-200)" }}>
              Hoe het begon
            </h2>
            <p className="body-3" style={{ color: "var(--text-secondary)", marginBottom: "var(--space-200)" }}>
              Ik ben Jelte Janssen. Na jaren jeugdtraining bij IVO Velden wilde
              ik iets wat in de grote clubgroep vaak mist: echte aandacht per
              speler. Extra training naast de club, in kleine groepjes, waarin
              je merkt dat je vooruitgaat. Techniek, keuzes onder druk,
              zelfvertrouwen. Daarom startte ik Janssen Voetbalschool (KvK{" "}
              {BUSINESS.kvk}) op{" "}
              <a
                href={getMapsUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
              >
                {getFullAddressLine()}
              </a>
              .{" "}
              <a
                href={omroepUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
              >
                Omroep Venlo
              </a>{" "}
              schreef daar al vroeg over.
            </p>
            <p className="body-3" style={{ color: "var(--text-secondary)", marginBottom: "var(--space-200)" }}>
              Wat klein begon, groeide mee. Meer ouders en spelers wilden mee,
              en ik wilde de kwaliteit hoog houden. Daarom trainen Rik en Wout
              nu mee. Samen geven we sessies van 60 minuten, gericht op jouw
              doelen: sneller handelen, sterker in 1 tegen 1, of meer zekerheid
              in de wedstrijd. Naast de school werk ik zelf als hoofdtrainer van
              FCV JO15-1 en assistent bij VVV-Venlo jeugd. Die ervaring nemen
              we mee naar elke training.
            </p>
            <p className="body-3" style={{ color: "var(--text-secondary)", marginBottom: 0 }}>
              Voor de allerjongsten is er de{" "}
              <Link href="/mini-voetbalschool" className="text-link">
                Mini Voetbalschool
              </Link>{" "}
              (3 t/m 5 jaar). Bekijk de{" "}
              <Link href="/pakketten" className="text-link">
                pakketten en tarieven
              </Link>{" "}
              of de{" "}
              <Link href="/trainingen" className="text-link">
                trainingsplanning
              </Link>
              . Vragen? Mail{" "}
              <a href={`mailto:${BUSINESS.email}`} className="text-link">
                {BUSINESS.email}
              </a>{" "}
              of bel{" "}
              <a href={`tel:${BUSINESS.telephone}`} className="text-link">
                {BUSINESS.telephoneDisplay}
              </a>
              .
            </p>
          </div>
        </section>

        <FirstTrainingCta
          description="Vraag een proefles aan. We plannen samen een moment op Sportpark Theo Lommen in Velden."
          href="/proefles-aanvragen"
          ctaLabel="Proefles aanvragen"
        />
      </main>
    </>
  );
}
