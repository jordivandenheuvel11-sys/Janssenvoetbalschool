import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import FirstTrainingCta from "@/components/FirstTrainingCta";
import ContactLink from "@/components/contact/ContactLink";

export const metadata: Metadata = {
  title: "Mini Voetbalschool Janssen",
  description:
    "Mini Voetbalschool Janssen voor kinderen van 3 t/m 5 jaar. Speels ouder-kind voetbalprogramma in de sportzaal, vanaf 6 september.",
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
  {
    src: "/gallery/g6.jpg",
    alt: "Trainingsballen klaar voor de volgende sessie",
  },
];

export default function MiniVoetbalschoolPage() {
  return (
    <main>
      <section className="hero-split">
        <div className="hero-copy">
          <p className="eyebrow">Janssen Voetbalschool</p>
          <h1 className="heading-1 text-fade">
            Mini
            <br />
            Voetbalschool
          </h1>
          <p className="body-2">
            Speels voetbal voor ouder en kind, van 3 t/m 5 jaar. Vanaf 6
            september in de sportzaal.
          </p>
          <div className="hero-actions">
            <ContactLink
              href="/contact?onderwerp=Mini%20Voetbalschool"
              type="mini-voetbalschool"
              subject="Mini Voetbalschool"
              className="btn btn-primary"
            >
              Aanmelden voor de Mini
            </ContactLink>
          </div>
        </div>
        <figure className="hero-figure">
          <img
            src="/gallery/g4.jpg"
            alt="Jonge kinderen met de bal bij Mini Voetbalschool Janssen"
            width={1600}
            height={1067}
            fetchPriority="high"
            decoding="async"
          />
        </figure>
      </section>

      {/* Intro + foto */}
      <section
        style={{
          backgroundColor: "#ffffff",
          color: "#0f0f0f",
          display: "flex",
          flexWrap: "wrap",
          position: "relative",
          zIndex: 20,
        }}
      >
        <div
          style={{
            flex: "1 1 480px",
            minHeight: "52vh",
            position: "relative",
            overflow: "hidden",
            padding: "24px",
          }}
        >
          <img
            src="/about-us-new.webp"
            alt="Trainingssfeer bij Janssen Voetbalschool"
            width={1200}
            height={800}
            loading="lazy"
            decoding="async"
            style={{
              width: "100%",
              height: "100%",
              minHeight: "420px",
              objectFit: "cover",
              borderRadius: "var(--radius)",
            }}
          />
        </div>

        <div
          style={{
            flex: "1 1 480px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "64px 24px",
            minHeight: "52vh",
          }}
        >
          <div style={{ maxWidth: "500px" }}>
            <p className="eyebrow">Nieuw dit seizoen</p>
            <h2 className="heading-3" style={{ marginBottom: 24 }}>
              De allereerste stappen met de bal.
            </h2>
            <p
              style={{
                fontSize: "18px",
                lineHeight: 1.75,
                color: "#4a4a4a",
                fontWeight: 500,
                margin: 0,
              }}
            >
              Mini Voetbalschool Janssen is een speels programma voor ouder en kind in de sportzaal. Samen
              ontdekken jullie balgevoel, bewegen en het plezier van voetbal, in een veilige,
              kleinschalige setting onder begeleiding van Janssen Voetbalschool.
            </p>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="section-block">
        <div className="container">
          <p className="eyebrow">Het programma</p>
          <h2 className="heading-3" style={{ marginBottom: 48 }}>
            Wat kun je verwachten?
          </h2>
          <div className="faq-list">
            {highlights.map((item) => (
              <article key={item.label} className="faq-row">
                <h3 className="heading-5">{item.value}</h3>
                <p className="body-3 muted">
                  <span className="caption-3" style={{ display: "block", color: "var(--accent)", marginBottom: 8 }}>
                    {item.label}
                  </span>
                  {item.detail}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section style={{ backgroundColor: "#ffffff", padding: "100px 24px 80px", position: "relative", zIndex: 20 }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "56px" }}>
            <p className="eyebrow">Sfeerimpressie</p>
            <h2 className="heading-3" style={{ marginBottom: 16 }}>
              Training bij Janssen
            </h2>
            <p
              style={{
                margin: "0 auto",
                maxWidth: "520px",
                fontSize: "17px",
                color: "#5b5c5e",
                lineHeight: 1.65,
              }}
            >
              Een kijkje bij onze trainingen: aandacht, energie en het plezier van het spel.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(12, 1fr)",
              gap: "16px",
            }}
          >
            {gallery.map((photo, index) => {
              const spans =
                index === 0
                  ? { gridColumn: "span 7", minHeight: "380px" }
                  : index === 1
                    ? { gridColumn: "span 5", minHeight: "380px" }
                    : { gridColumn: "span 4", minHeight: "260px" };

              return (
                <div
                  key={photo.src}
                  className="mini-gallery-item"
                  style={{
                    ...spans,
                    overflow: "hidden",
                    borderRadius: "var(--radius)",
                    position: "relative",
                  }}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    width={800}
                    height={600}
                    loading="lazy"
                    decoding="async"
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                      transition: "transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
                    }}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <FirstTrainingCta
        description="Meld je kind aan voor mijn Mini Voetbalschool. Start vanaf 6 september."
        href="/contact?onderwerp=Mini%20Voetbalschool"
        ctaLabel="Aanmelden voor de Mini"
        type="mini-voetbalschool"
        subject="Mini Voetbalschool"
      />

      <style>{`
        @media (max-width: 768px) {
          .mini-gallery-item {
            grid-column: span 12 !important;
            min-height: 240px !important;
          }
        }
        .mini-gallery-item:hover img {
          transform: scale(1.04);
        }
      `}</style>
    </main>
  );
}
