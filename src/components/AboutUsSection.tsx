import Link from "next/link";
import Reveal from "@/components/Reveal";
import SiteImage from "@/components/SiteImage";
import { GALLERY } from "@/lib/gallery";

export default function AboutUsSection() {
  return (
    <section
      id="mijn-verhaal"
      className="section section-soft"
      aria-labelledby="verhaal-heading"
    >
      <div className="container">
        <Reveal className="benefit-row benefit-row--flip">
          <div className="benefit-row__media">
            <SiteImage
              photo={GALLERY.waiting}
              fill
              sizes="(max-width: 968px) 100vw, 520px"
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
            <p
              className="body-3"
              style={{ color: "var(--text-secondary)", marginBottom: "var(--space-200)" }}
            >
              Ik ben Jelte Janssen. Bij Janssen Voetbalschool geloof ik dat elk
              kind uit de regio Venlo het verdient om met plezier en
              zelfverzekerdheid te spelen. Mijn trainingen in Velden zijn
              gemaakt om techniek én karakter te versterken, met persoonlijke
              aandacht in plaats van een grote groep.
            </p>
            <Link href="/over-ons" className="text-link body-4">
              Lees hoe het begon
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
