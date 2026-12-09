import type { Metadata } from "next";
import FirstTrainingCta from "@/components/FirstTrainingCta";
import ContactLink from "@/components/contact/ContactLink";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Mini Voetbalschool Janssen",
  description:
    "Mini Voetbalschool Janssen voor kinderen van 3 t/m 5 jaar. Speels ouder kind voetbalprogramma in de sportzaal, vanaf 6 september.",
  alternates: { canonical: "/mini-voetbalschool" },
};

const highlights = [
  {
    label: "Leeftijd",
    value: "3 t/m 5 jaar",
    detail: "Een veilige eerste kennismaking met bal en beweging.",
  },
  {
    label: "Start",
    value: "6 september",
    detail: "Nieuw dit seizoen. Meld je op tijd aan.",
  },
  {
    label: "Vorm",
    value: "Ouder en kind",
    detail: "Samen spelen, ontdekken en genieten in de sportzaal.",
  },
  {
    label: "Focus",
    value: "Plezier eerst",
    detail: "Speels bewegen, balgevoel en zelfvertrouwen opbouwen.",
  },
];

const gallery = [
  {
    src: "/gallery/g1.jpg",
    alt: "Trainer met jonge spelers tijdens een training van Janssen Voetbalschool",
  },
  {
    src: "/gallery/g4.jpg",
    alt: "Jonge voetballers in actie op het veld",
  },
  {
    src: "/gallery/g2.jpg",
    alt: "Jonge speler met bal op het trainingsveld",
  },
  {
    src: "/gallery/g5.jpg",
    alt: "Concentratie en balgevoel tijdens de training",
  },
];

export default function MiniVoetbalschoolPage() {
  return (
    <main style={{ backgroundColor: "var(--surface-inverse)", color: "#ffffff", minHeight: "100vh" }}>
      <section className="hero" aria-labelledby="mini-hero-heading">
        <div className="hero__media" aria-hidden="true">
          <img
            src="/gallery/g4.jpg"
            alt=""
            width={1600}
            height={1067}
            fetchPriority="high"
            decoding="async"
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
          <div className="hero__scrim" />
        </div>
        <div className="hero__content" style={{ textAlign: "left" }}>
          <span className="hero__brand">Janssen Voetbalschool</span>
          <h1 id="mini-hero-heading" className="hero__title hero-heading-gradient">
            Mini Voetbalschool
          </h1>
          <p className="hero__sub">
            Speels ouder kind voetbal voor kinderen van 3 t/m 5 jaar. Vanaf 6 september in de sportzaal.
          </p>
          <ContactLink
            href="/contact?onderwerp=Mini%20Voetbalschool"
            type="mini-voetbalschool"
            subject="Mini Voetbalschool"
            className="btn btn-secondary btn-lg"
          >
            Aanmelden voor Mini
          </ContactLink>
        </div>
      </section>

      <section className="section" style={{ background: "var(--surface-primary)", color: "var(--text-primary)" }}>
        <div className="container">
          <Reveal className="benefit-row">
            <div className="benefit-row__media">
              <img
                src="/about-us-new.webp"
                alt="Trainingssfeer bij Janssen Voetbalschool"
                width={1200}
                height={800}
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="benefit-row__copy">
              <span className="eyebrow">Nieuw dit seizoen</span>
              <h2 className="heading-3" style={{ marginBottom: "var(--space-200)" }}>
                De allereerste stappen met de bal
              </h2>
              <p className="body-3" style={{ color: "var(--text-secondary)" }}>
                Mini Voetbalschool Janssen is een speels ouder kind programma in de sportzaal.
                Samen ontdekken jullie balgevoel, bewegen en het plezier van voetbal, in een
                veilige, kleinschalige setting.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <Reveal style={{ marginBottom: "var(--space-600)", maxWidth: "40rem" }}>
            <span className="eyebrow">In het kort</span>
            <h2 className="heading-3">Wat je mag verwachten</h2>
          </Reveal>
          <div className="steps">
            {highlights.map((item) => (
              <Reveal key={item.label} className="step" style={{ borderColor: "rgba(255,255,255,0.12)" }}>
                <span className="step__index">{item.label}</span>
                <h3 className="heading-6">{item.value}</h3>
                <p className="body-6" style={{ color: "rgba(255,255,255,0.65)" }}>
                  {item.detail}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--surface-secondary)", color: "var(--text-primary)" }}>
        <div className="container">
          <Reveal style={{ marginBottom: "var(--space-500)" }}>
            <span className="eyebrow">Sfeer</span>
            <h2 className="heading-3">Zo ziet Mini eruit</h2>
          </Reveal>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "var(--space-300)",
            }}
          >
            {gallery.map((item) => (
              <Reveal key={item.src}>
                <div
                  style={{
                    position: "relative",
                    aspectRatio: "4 / 3",
                    overflow: "hidden",
                    borderRadius: "var(--radius-2xl)",
                    background: "var(--surface-inverse-soft)",
                  }}
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    width={800}
                    height={600}
                    loading="lazy"
                    decoding="async"
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FirstTrainingCta
        description="Wil je Mini Voetbalschool uitproberen? Stuur een bericht, dan kijk ik mee naar een passende start."
        href="/contact?onderwerp=Mini%20Voetbalschool"
        ctaLabel="Aanmelden voor Mini"
        type="mini-voetbalschool"
        subject="Mini Voetbalschool"
        imageSrc="/gallery/g4.jpg"
      />
    </main>
  );
}
