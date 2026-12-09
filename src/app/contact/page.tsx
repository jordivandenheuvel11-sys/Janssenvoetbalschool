import type { Metadata } from "next";
import ContactLink from "@/components/contact/ContactLink";
import OpenContactOnMount from "@/components/contact/OpenContactOnMount";
import { BUSINESS, getFullAddressLine, getMapsUrl } from "@/lib/business";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Neem contact op met Janssen Voetbalschool in Velden (gemeente Venlo). Sportpark Theo Lommen, Schandeloseweg 1a, 5941 CP Velden.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact | Janssen Voetbalschool",
    description:
      "Contact Janssen Voetbalschool. Sportpark Theo Lommen, Schandeloseweg 1a, 5941 CP Velden.",
    url: "/contact",
  },
};

type ContactPageProps = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const params = await searchParams;
  const onderwerp = typeof params.onderwerp === "string" ? params.onderwerp : undefined;
  const type = onderwerp?.toLowerCase().includes("mini") ? "mini-voetbalschool" : "contact";

  return (
    <main>
      <OpenContactOnMount type={type} subject={onderwerp} />
      <header className="page-intro">
        <div className="page-intro-inner">
          <p className="eyebrow">Contact</p>
          <h1 className="heading-2 text-fade">Stel je vraag aan Jelte.</h1>
          <p className="body-2 muted measure">
            Het formulier opent vanzelf. Ik lees je bericht en reageer via e-mail
            of telefoon.
          </p>
          <div style={{ marginTop: 32 }}>
            <ContactLink href="/contact" type={type} subject={onderwerp} className="btn btn-primary">
              Formulier openen
            </ContactLink>
          </div>
          <div style={{ marginTop: 48 }}>
            <p className="caption-3" style={{ marginBottom: 8 }}>
              Locatie
            </p>
            <p className="body-2">
              <a className="text-link" href={getMapsUrl()} target="_blank" rel="noopener noreferrer">
                {getFullAddressLine()}
              </a>
            </p>
            <p className="body-5 muted" style={{ marginTop: 8 }}>
              <a href={`tel:${BUSINESS.telephone}`}>{BUSINESS.telephoneDisplay}</a>
              {" · "}
              <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>
            </p>
            <p className="caption-2 muted" style={{ marginTop: 8 }}>
              KvK {BUSINESS.kvk} · Trainer {BUSINESS.trainerName}
            </p>
          </div>
        </div>
      </header>
    </main>
  );
}
