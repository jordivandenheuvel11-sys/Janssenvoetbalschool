import Link from "next/link";

const packages = [
  {
    name: "Techniektraining",
    sessions: "10 lessen",
    price: "150",
    priceSuffix: "voor 10 lessen",
    description: "Een blok van tien lessen om techniek en wedstrijdkeuzes te oefenen.",
    features: [
      "Blok van 10 lessen",
      "Persoonlijke aandacht",
      "Focus op alle facetten",
      "Inclusief evaluatie",
    ],
    picked: true,
  },
  {
    name: "Jaarpakket",
    sessions: "40 lessen",
    price: "500",
    priceSuffix: "voor 40 lessen",
    description: "Voor spelers die een heel seizoen structureel willen trainen.",
    features: [
      "Beste prijs per les",
      "40 sessies van 60 min",
      "Lange termijn ontwikkeling",
      "Gepersonaliseerd plan",
    ],
    picked: false,
  },
  {
    name: "Twee op één",
    sessions: "per les",
    price: "25",
    priceSuffix: "per les",
    description: "Eén trainer met twee kinderen. Meer aandacht, gericht op jullie doelen.",
    features: [
      "1 trainer, 2 kinderen",
      "Meer individuele aandacht",
      "Gericht op jouw doelen",
      "Flexibel in te plannen",
    ],
    picked: false,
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
  const headingClass = headingAs === "h1" ? "heading-2 text-fade" : "heading-3";

  return (
    <section id="pakketten" className="section-block" style={{ paddingTop: headingAs === "h1" ? 128 : undefined }}>
      <div className="container">
        <div className="measure" style={{ marginBottom: 64 }}>
          <p className="eyebrow">Pakketten</p>
          <Heading className={headingClass}>
            {headingOverride ?? "Kies een blok lessen"}
          </Heading>
          <p className="body-2 muted" style={{ marginTop: 16 }}>
            Een seizoen, tien lessen, of een sessie met twee kinderen. Prijzen
            zijn de tarieven van Janssen Voetbalschool.
          </p>
        </div>

        <div className="package-grid">
          {packages.map((pkg) => (
            <article key={pkg.name} className={`package-card${pkg.picked ? " is-picked" : ""}`}>
              <p className="caption-3 package-kicker" style={{ color: pkg.picked ? "#ffffff" : undefined }}>
                {pkg.picked ? <span className="flag">Meest gekozen</span> : pkg.sessions}
              </p>
              <h3 className="heading-5 package-title" style={{ color: "inherit" }}>
                {pkg.name}
              </h3>
              <p className="package-price">
                <strong>€{pkg.price}</strong>
                <span className="body-5 package-suffix">{pkg.priceSuffix}</span>
              </p>
              <p className={`body-3 package-desc ${pkg.picked ? "" : "muted"}`}>{pkg.description}</p>
              <ul className="package-features body-5">
                {pkg.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <Link
                href={`/inschrijven?pakket=${encodeURIComponent(`${pkg.name}, €${pkg.price} ${pkg.priceSuffix}`)}`}
                className={`btn ${pkg.picked ? "btn-primary" : "btn-secondary"}`}
              >
                Kies dit pakket
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
