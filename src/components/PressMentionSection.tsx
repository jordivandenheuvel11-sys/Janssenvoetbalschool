import Reveal from "@/components/Reveal";

const ARTICLE_URL =
  "https://omroepvenlo.nl/nieuws/artikel/jelte-janssen-19-heeft-zijn-eigen-voetbalschool";

export default function PressMentionSection() {
  return (
    <section
      className="section-tight"
      aria-label="Gezien bij Omroep Venlo"
      style={{
        background: "var(--surface-primary)",
        borderTop: "1px solid var(--border-subtle)",
        borderBottom: "1px solid var(--border-subtle)",
      }}
    >
      <div className="container">
        <Reveal style={{ textAlign: "center", maxWidth: 560, margin: "0 auto" }}>
          <span className="eyebrow" style={{ marginBottom: "var(--space-200)" }}>
            Gezien bij
          </span>
          <a
            href={ARTICLE_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "var(--space-100)",
              textDecoration: "none",
              color: "inherit",
            }}
          >
            <img
              src="/press/omroep-venlo-dark.svg"
              alt="Omroep Venlo"
              width={140}
              height={30}
              style={{ width: "min(140px, 55%)", height: "auto" }}
            />
            <h2 className="heading-6" style={{ margin: 0, maxWidth: "28ch" }}>
              Jelte Janssen (19) heeft zijn eigen voetbalschool
            </h2>
            <span className="caption-3" style={{ color: "var(--action-primary)" }}>
              Lees het artikel
            </span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
