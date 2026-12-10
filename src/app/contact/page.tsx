import type { Metadata } from "next";
import ContactLink from "@/components/contact/ContactLink";
import OpenContactOnMount from "@/components/contact/OpenContactOnMount";
import { BUSINESS, getFullAddressLine, getMapsUrl } from "@/lib/business";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Neem contact op met Janssen Voetbalschool in Velden (gemeente Venlo). Sportpark Theo Lommen, Schandeloseweg 1a, 5941 CP Velden. Vragen over trainingen of de Mini Voetbalschool? Ik help je graag.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact | Janssen Voetbalschool",
    description:
      "Contact Janssen Voetbalschool — Sportpark Theo Lommen, Schandeloseweg 1a, 5941 CP Velden.",
    url: "/contact",
  },
};

type ContactPageProps = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const params = await searchParams;
  const onderwerp =
    typeof params.onderwerp === "string" ? params.onderwerp : undefined;
  const type = onderwerp?.toLowerCase().includes("mini")
    ? "mini-voetbalschool"
    : "contact";

  return (
    <main
      style={{
        backgroundColor: "var(--surface-primary)",
        color: "var(--text-primary)",
        minHeight: "100vh",
      }}
    >
      <OpenContactOnMount type={type} subject={onderwerp} />
      <div
        className="container"
        style={{
          paddingTop: "calc(var(--space-900) + var(--navbar-offset))",
          paddingBottom: "var(--space-800)",
          maxWidth: 720,
        }}
      >
        <span className="eyebrow">Contact</span>
        <h1 className="heading-3" style={{ marginBottom: "var(--space-200)" }}>
          Stel je vraag
        </h1>
        <p
          className="body-3"
          style={{ color: "var(--text-secondary)", marginBottom: "var(--space-400)" }}
        >
          {BUSINESS.trainerName} · {getFullAddressLine()}
        </p>
        <ul
          className="body-3"
          style={{
            listStyle: "none",
            padding: 0,
            margin: "0 0 var(--space-400)",
            display: "flex",
            flexDirection: "column",
            gap: "var(--space-100)",
            color: "var(--text-secondary)",
          }}
        >
          <li>
            Tel.{" "}
            <a href={`tel:${BUSINESS.telephone}`} className="text-link">
              {BUSINESS.telephoneDisplay}
            </a>
          </li>
          <li>
            Mail{" "}
            <a href={`mailto:${BUSINESS.email}`} className="text-link">
              {BUSINESS.email}
            </a>
          </li>
          <li>
            <a href={getMapsUrl()} target="_blank" rel="noopener noreferrer" className="text-link">
              Route naar Sportpark Theo Lommen
            </a>
          </li>
        </ul>
        <ContactLink href="/contact" type={type} subject={onderwerp} className="btn btn-primary btn-lg">
          Open contactformulier
        </ContactLink>
      </div>
    </main>
  );
}
