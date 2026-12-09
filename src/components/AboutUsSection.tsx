import Image from "next/image";
import Reveal from "@/components/Reveal";

export default function AboutUsSection() {
  return (
    <section id="mijn-verhaal" className="section-block" aria-labelledby="verhaal-heading">
      <div className="container">
        <Reveal>
          <article className="story-row is-flip">
            <div className="story-photo">
              <Image
                src="/about-us-new.webp"
                alt="Training van Janssen Voetbalschool op het veld"
                fill
                sizes="(max-width: 960px) 100vw, 560px"
                quality={75}
              />
            </div>
            <div className="story-copy">
              <p className="eyebrow">Mijn verhaal</p>
              <h2 id="verhaal-heading" className="heading-3" style={{ marginBottom: 16 }}>
                Ik kijk mee tot het klikt.
              </h2>
              <p className="body-3">
                Ik train jeugd uit Velden en de gemeente Venlo naast hun club.
                In een klein groepje kijk ik mee naar aanname, dribbelen en de
                keuze in de wedstrijd. Techniek en zelfvertrouwen groeien
                samen, op Sportpark Theo Lommen.
              </p>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
