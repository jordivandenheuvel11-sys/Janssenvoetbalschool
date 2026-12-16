import Link from "next/link";
import Reveal from "@/components/Reveal";

const packages = [
  {
    name: "Techniektraining",
    sessions: "10 lessen",
    price: "150",
    priceSuffix: "/ 10 lessen",
    description: "Een volledig trainingsblok om je spel steviger te maken.",
    features: [
      "Blok van 10 lessen",
      "Persoonlijke aandacht",
      "Focus op alle facetten",
      "Inclusief evaluatie",
    ],
    popular: true,
  },
  {
    name: "Jaarpakket",
    sessions: "40 lessen",
    price: "500",
    priceSuffix: "/ 40 lessen",
    description: "Voor spelers die een heel seizoen structureel willen trainen.",
    features: [
      "Beste prijs per les",
      "40 sessies van 60 min",
      "Lange termijn ontwikkeling",
      "Gepersonaliseerd plan",
    ],
    popular: false,
  },
  {
    name: "2 op 1 training",
    sessions: "per les",
    price: "25",
    priceSuffix: "/ per les",
    description: "Meer individuele aandacht: 1 trainer met 2 kinderen.",
    features: [
      "1 trainer, 2 kinderen",
      "Meer individuele aandacht",
      "Gericht op jouw doelen",
      "Flexibel in te plannen",
    ],
    popular: false,
  },
  {
    name: "1 op 1 training",
    sessions: "per les",
    price: "50",
    priceSuffix: "/ per les",
    description: "Alle aandacht voor één speler: 1 trainer met 1 kind. Maximale focus op jouw ontwikkeling.",
    features: [
      "1 trainer, 1 kind",
      "Volledige individuele aandacht",
      "Gericht op jouw doelen",
      "Flexibel in te plannen",
    ],
    popular: false,
  },
];

type PackagesSectionProps = {
  headingOverride?: string;
  headingAs?: "h1" | "h2";
};

export default function PackagesSection({
  headingOverride,
  headingAs = "h2",
}: PackagesSectionProps) {
  const Heading = headingAs === "h1" ? "h1" : "h2";

  return (
    <section
      id="pakketten"
      className="section section-dark"
      style={{ scrollMarginTop: 100 }}
      aria-labelledby="pakketten-heading"
    >
      <div className="container">
        <Reveal style={{ marginBottom: "var(--space-700)", maxWidth: 640 }}>
          <span className="eyebrow">Trainen en ontwikkelen</span>
          <Heading
            id="pakketten-heading"
            className="heading-3"
            style={{ marginBottom: "var(--space-200)" }}
          >
            {headingOverride ?? "Kies jouw pakket"}
          </Heading>
          <p className="body-3" style={{ color: "rgba(255,255,255,0.65)" }}>
            Investeer in je ontwikkeling op het veld met trajecten die passen bij
            jouw tempo.
          </p>
        </Reveal>

        <div className="packages-grid">
          {packages.map((pkg) => (
            <Reveal
              key={pkg.name}
              className={`package-card${pkg.popular ? " is-popular" : ""}`}
            >
              <div className="package-card__body">
                {pkg.popular && (
                  <span
                    className="caption-3"
                    style={{
                      display: "inline-block",
                      marginBottom: "var(--space-200)",
                      color: "var(--action-primary)",
                    }}
                  >
                    Meest gekozen
                  </span>
                )}
                <h3 className="heading-6" style={{ marginBottom: "var(--space-75)" }}>
                  {pkg.name}
                </h3>
                <p className="caption-2" style={{ color: "rgba(255,255,255,0.55)" }}>
                  {pkg.sessions}
                </p>
                <p
                  className="heading-4"
                  style={{ margin: "var(--space-300) 0 var(--space-75)" }}
                >
                  €{pkg.price}
                  <span className="body-6" style={{ color: "rgba(255,255,255,0.55)" }}>
                    {" "}
                    {pkg.priceSuffix}
                  </span>
                </p>
                <p className="body-6" style={{ color: "rgba(255,255,255,0.72)" }}>
                  {pkg.description}
                </p>
                <ul>
                  {pkg.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </div>
              <div className="package-card__cta">
                <Link
                  href={`/inschrijven?pakket=${encodeURIComponent(`${pkg.name} — €${pkg.price} ${pkg.priceSuffix.replace("/ ", "")}`)}`}
                  className="btn btn-secondary"
                  style={{ width: "100%" }}
                >
                  Pakket aanvragen
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
