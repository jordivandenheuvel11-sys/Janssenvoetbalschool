import Image from "next/image";
import Reveal from "@/components/Reveal";

export default function AboutUsSection() {
  return (
    <section
      id="mijn-verhaal"
      className="section"
      aria-labelledby="verhaal-heading"
    >
      <div className="container">
        <Reveal className="benefit-row benefit-row--flip">
          <div className="benefit-row__media">
            <Image
              src="/about-us-new.webp"
              alt="Training bij Janssen Voetbalschool"
              fill
              sizes="(max-width: 768px) 100vw, 520px"
              quality={90}
              style={{ objectFit: "cover" }}
            />
          </div>
          <div className="benefit-row__copy">
            <span className="eyebrow">Mijn verhaal</span>
            <h2
              id="verhaal-heading"
              className="heading-3"
              style={{ marginBottom: "var(--space-200)" }}
            >
              Zelfvertrouwen op het veld
            </h2>
            <p className="body-3" style={{ color: "var(--text-secondary)" }}>
              Bij Janssen Voetbalschool geloof ik dat elk kind uit de regio Venlo
              het verdient om met plezier en zelfverzekerdheid op het veld te
              staan. Mijn individuele trainingen in Velden (gemeente Venlo) zijn
              ontworpen om niet alleen de techniek, maar ook het karakter van uw
              kind te versterken. Door persoonlijke aandacht en gericht maatwerk
              bouw ik aan een fundament van technische perfectie, waardoor uw kind
              met trots en overtuiging elke wedstrijd ingaat.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
