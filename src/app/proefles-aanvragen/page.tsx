import type { Metadata } from "next";
import ContactLink from "@/components/contact/ContactLink";
import OpenContactOnMount from "@/components/contact/OpenContactOnMount";
import { BUSINESS, getFullAddressLine } from "@/lib/business";

export const metadata: Metadata = {
  title: "Proefles aanvragen",
  description:
    "Vraag een proefles aan bij Janssen Voetbalschool in Velden, gemeente Venlo. Individuele voetbaltraining voor jeugdspelers. Ik plan samen met jou een moment in.",
  alternates: { canonical: "/proefles-aanvragen" },
  openGraph: {
    title: "Proefles aanvragen | Janssen Voetbalschool",
    description:
      "Vraag een proefles aan voor individuele voetbaltraining in Velden (gemeente Venlo).",
    url: "/proefles-aanvragen",
  },
};

export default function ProeflesAanvragenPage() {
  return (
    <main
      style={{
        backgroundColor: "var(--surface-primary)",
        color: "var(--text-primary)",
        minHeight: "100vh",
      }}
    >
      <OpenContactOnMount type="proefles" subject="Proefles aanvraag" />
      <div
        className="container"
        style={{
          paddingTop: "calc(var(--space-900) + var(--navbar-offset))",
          paddingBottom: "var(--space-800)",
          maxWidth: 720,
        }}
      >
        <span className="eyebrow">Proefles</span>
        <h1 className="heading-3" style={{ marginBottom: "var(--space-200)" }}>
          Proefles aanvragen
        </h1>
        <p
          className="body-3"
          style={{ color: "var(--text-secondary)", marginBottom: "var(--space-400)" }}
        >
          Plan een eerste training bij Janssen Voetbalschool op {getFullAddressLine()}.
          Ik neem contact met je op via {BUSINESS.telephoneDisplay} of{" "}
          {BUSINESS.email}.
        </p>
        <ContactLink
          href="/proefles-aanvragen"
          type="proefles"
          className="btn btn-primary btn-lg"
        >
          Open aanvraagformulier
        </ContactLink>
        <p className="caption-2" style={{ marginTop: "var(--space-300)", color: "var(--text-muted)" }}>
          Eerst een proefles. Daarna pas een pakket kiezen.
        </p>
      </div>
    </main>
  );
}
