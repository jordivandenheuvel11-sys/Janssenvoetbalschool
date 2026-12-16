import Link from "next/link";
import ContactLink from "@/components/contact/ContactLink";
import { BUSINESS, getFullAddressLine, getMapsUrl } from "@/lib/business";

export type LocalGuideRelated = { href: string; label: string };

type LocalGuideLayoutProps = {
  eyebrow: string;
  title: string;
  lead: string;
  children: React.ReactNode;
  related?: LocalGuideRelated[];
};

export default function LocalGuideLayout({
  eyebrow,
  title,
  lead,
  children,
  related = [],
}: LocalGuideLayoutProps) {
  return (
    <main style={{ backgroundColor: "var(--surface-primary)", color: "var(--text-primary)", minHeight: "100vh" }}>
      <header className="page-header">
        <div className="container">
          <div className="page-header__inner">
            <span className="eyebrow">{eyebrow}</span>
            <h1 className="heading-3 hero-heading-gradient" style={{ marginBottom: "var(--space-200)" }}>
              {title}
            </h1>
            <p className="body-3" style={{ color: "rgba(255,255,255,0.78)", maxWidth: "40rem" }}>
              {lead}
            </p>
          </div>
        </div>
      </header>

      <article
        className="body-3"
        style={{
          maxWidth: 720,
          margin: "0 auto",
          padding: "var(--space-700) var(--space-300) var(--space-500)",
          color: "var(--text-secondary)",
        }}
      >
        {children}

        <aside
          style={{
            marginTop: "var(--space-600)",
            paddingTop: "var(--space-400)",
            borderTop: "1px solid var(--border-subtle)",
          }}
        >
          <h2 className="heading-6" style={{ marginBottom: "var(--space-100)", color: "var(--text-primary)" }}>
            Locatie en contact
          </h2>
          <p style={{ margin: "0 0 var(--space-75)" }}>
            <a href={getMapsUrl()} target="_blank" rel="noopener noreferrer" className="text-link">
              {getFullAddressLine()}
            </a>
          </p>
          <p style={{ margin: "0 0 var(--space-75)" }}>
            Tel.{" "}
            <a href={`tel:${BUSINESS.telephone}`}>{BUSINESS.telephoneDisplay}</a>
            {" · "}
            <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>
          </p>
          <p className="caption-2" style={{ margin: 0, color: "var(--text-muted)" }}>
            KvK {BUSINESS.kvk} · Trainer {BUSINESS.trainerName}
          </p>

          <div style={{ marginTop: "var(--space-400)", display: "flex", flexWrap: "wrap", gap: "var(--space-100)" }}>
            <ContactLink
              href="/proefles-aanvragen"
              type="proefles"
              className="btn btn-primary"
            >
              Proefles aanvragen
            </ContactLink>
            <Link href="/pakketten" className="btn" style={{ background: "var(--surface-inverse)", color: "#fff" }}>
              Pakketten
            </Link>
          </div>
        </aside>

        {related.length > 0 && (
          <nav aria-label="Gerelateerd" style={{ marginTop: "var(--space-600)" }}>
            <h2 className="heading-6" style={{ marginBottom: "var(--space-200)", color: "var(--text-primary)" }}>
              Meer over training in de regio
            </h2>
            <ul style={{ margin: 0, paddingLeft: "1.2em", display: "flex", flexDirection: "column", gap: "var(--space-75)" }}>
              {related.map((r) => (
                <li key={r.href}>
                  <Link href={r.href} className="text-link">
                    {r.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </article>
    </main>
  );
}
