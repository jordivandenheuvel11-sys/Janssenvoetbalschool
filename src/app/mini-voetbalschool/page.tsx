import type { Metadata } from "next";
import FirstTrainingCta from "@/components/FirstTrainingCta";
import ContactLink from "@/components/contact/ContactLink";
import Reveal from "@/components/Reveal";
import SiteImage from "@/components/SiteImage";
import { GALLERY } from "@/lib/gallery";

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

export default function MiniVoetbalschoolPage() {
  return (
    <main style={{ backgroundColor: "var(--surface-inverse)", color: "#ffffff", minHeight: "100vh" }}>
      <section className="hero" aria-labelledby="mini-hero-heading">
        <div className="hero__media" aria-hidden="true">
          <SiteImage photo={GALLERY.action} fill priority sizes="100vw" quality={90} />
          <div className="hero__scrim" />
        </div>
        <div className="container hero__content">
          <p className="hero__brand">Janssen Voetbalschool</p>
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
              <SiteImage photo={GALLERY.waiting} fill sizes="(max-width: 968px) 100vw, 520px" />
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

      <FirstTrainingCta
        description="Wil je Mini Voetbalschool uitproberen? Stuur een bericht, dan kijk ik mee naar een passende start."
        href="/contact?onderwerp=Mini%20Voetbalschool"
        ctaLabel="Aanmelden voor Mini"
        type="mini-voetbalschool"
        subject="Mini Voetbalschool"
        photo={GALLERY.balls}
      />
    </main>
  );
}
