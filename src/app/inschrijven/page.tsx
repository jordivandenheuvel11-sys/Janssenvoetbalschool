import type { Metadata } from "next";
import Link from "next/link";
import InschrijvingForm from "@/components/InschrijvingForm";

export const metadata: Metadata = {
  title: "Inschrijven",
  description: "Schrijf je in voor een trainingspakket bij Janssen Voetbalschool in Velden.",
  alternates: { canonical: "/inschrijven" },
};

type InschrijvenPageProps = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export default async function InschrijvenPage({ searchParams }: InschrijvenPageProps) {
  const params = await searchParams;
  const pakket = typeof params.pakket === "string" ? params.pakket : undefined;

  return (
    <main>
      <header className="page-intro">
        <div className="page-intro-inner">
          <p className="eyebrow">Inschrijven</p>
          <h1 className="heading-2 text-fade">Aanmelden voor training</h1>
          <p className="body-2 muted measure">
            Vul je gegevens in. Jelte ontvangt je inschrijving en neemt contact op.
          </p>

          {pakket ? (
            <p className="body-5" style={{ marginTop: 32 }}>
              <span className="caption-3" style={{ display: "block", marginBottom: 8 }}>
                Geselecteerd pakket
              </span>
              {pakket}
            </p>
          ) : null}

          <div style={{ marginTop: 32 }}>
            <InschrijvingForm initialPakket={pakket} />
          </div>

          <p className="body-5 muted" style={{ marginTop: 32 }}>
            Liever eerst kijken?{" "}
            <Link href="/pakketten" className="text-link">
              Bekijk alle pakketten
            </Link>
          </p>
        </div>
      </header>
    </main>
  );
}
