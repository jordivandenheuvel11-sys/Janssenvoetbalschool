import Reveal from "@/components/Reveal";
import SiteImage from "@/components/SiteImage";
import { GALLERY } from "@/lib/gallery";

export default function ProblemSolution() {
  return (
    <section
      id="waarom-extra"
      className="section"
      aria-labelledby="probleem-heading"
    >
      <div className="container">
        <Reveal className="benefit-row">
          <div className="benefit-row__media">
            <SiteImage
              photo={GALLERY.skill}
              fill
              sizes="(max-width: 968px) 100vw, 520px"
            />
          </div>
          <div className="benefit-row__copy">
            <span className="eyebrow">Het verschil</span>
            <h2
              id="probleem-heading"
              className="heading-3"
              style={{ marginBottom: "var(--space-200)" }}
            >
              Clubtraining is de basis. Hier maak je de stappen ernaast.
            </h2>
            <p className="body-3" style={{ color: "var(--text-secondary)", marginBottom: "var(--space-200)" }}>
              In een grote groep mist vaak de tijd om echt te kijken naar jouw
              aanname, dribbelen of keuzes onder druk. Bij Janssen Voetbalschool
              train je in kleine groepjes van 60 minuten, met gerichte feedback
              van Jelte, Rik of Wout.
            </p>
            <p className="body-3" style={{ color: "var(--text-secondary)" }}>
              Resultaat waar ouders en spelers op mikken: meer ballenrust,
              sneller handelen en meer zelfvertrouwen in de wedstrijd.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
