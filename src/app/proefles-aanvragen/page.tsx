import type { Metadata } from "next";
import ContactLink from "@/components/contact/ContactLink";
import OpenContactOnMount from "@/components/contact/OpenContactOnMount";
import { BUSINESS, getFullAddressLine } from "@/lib/business";

export const metadata: Metadata = {
  title: "Proefles aanvragen",
  description:
    "Vraag een gratis proefles aan bij Janssen Voetbalschool in Velden, gemeente Venlo. Individuele voetbaltraining voor jeugdspelers.",
  alternates: { canonical: "/proefles-aanvragen" },
  openGraph: {
    title: "Proefles aanvragen | Janssen Voetbalschool",
    description: "Vraag een proefles aan voor individuele voetbaltraining in Velden (gemeente Venlo).",
    url: "/proefles-aanvragen",
  },
};

export default function ProeflesAanvragenPage() {
  return (
    <main>
      <OpenContactOnMount type="proefles" subject="Proefles aanvraag" />
      <header className="page-intro">
        <div className="page-intro-inner">
          <p className="eyebrow">Proefles</p>
          <h1 className="heading-2 text-fade">Proefles aanvragen</h1>
          <p className="body-2 muted measure">
            Laat je gegevens achter via het formulier. Ik neem contact met je op
            om de proefles in te plannen op {getFullAddressLine()}. De proefles
            is gratis.
          </p>
          <div style={{ marginTop: 32 }}>
            <ContactLink
              href="/proefles-aanvragen"
              type="proefles"
              subject="Proefles aanvraag"
              className="btn btn-primary"
            >
              Formulier openen
            </ContactLink>
          </div>
          <p className="caption-2 muted" style={{ marginTop: 32 }}>
            Trainer {BUSINESS.trainerName} · {BUSINESS.telephoneDisplay}
          </p>
        </div>
      </header>
    </main>
  );
}
