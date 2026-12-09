import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";

const BENEFITS = [
  {
    src: "/pitch/groep.jpg",
    alt: "Trainers en spelers samen op het veld tijdens de avondtraining",
    title: "Kleine groepjes",
    text: "Geen grote clubgroep. Ik zie elke speler en geef feedback tijdens de oefening.",
  },
  {
    src: "/pitch/pionnen.jpg",
    alt: "Spelers dribbelen tussen pionnen onder de veldverlichting",
    title: "Eén doel per sessie",
    text: "Aanname, dribbelen of de keuze. Zo weet je na het uur wat er beter ging.",
  },
  {
    src: "/pitch/meekijken.jpg",
    alt: "Trainer wijst een speler op de bal tijdens de training",
    title: "Persoonlijke aandacht",
    text: "Ik kijk mee tot het klikt. Extra training naast de club, gericht op jouw bal.",
  },
];

export default function HomeBenefits() {
  return (
    <section className="section-block" aria-labelledby="benefits-heading">
      <div className="container">
        <Reveal>
          <div className="measure" style={{ marginBottom: 64 }}>
            <p className="eyebrow">Waarom hier</p>
            <h2 id="benefits-heading" className="heading-3">
              Wat je krijgt op het veld.
            </h2>
            <p className="body-2 muted" style={{ marginTop: 16 }}>
              Extra voetbaltraining in Velden voor jeugd uit Limburg. Techniek,
              zelfvertrouwen en een groepje dat je kent.
            </p>
          </div>
        </Reveal>

        <div className="benefit-stack">
          {BENEFITS.map((item, index) => (
            <article
              key={item.src}
              className={`story-row${index % 2 === 1 ? " is-flip" : ""}`}
            >
              <figure className="story-photo">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 960px) 100vw, 55vw"
                  quality={75}
                />
              </figure>
              <div className="story-copy">
                <h3 className="heading-5">{item.title}</h3>
                <p className="body-3">{item.text}</p>
              </div>
            </article>
          ))}
        </div>

        <div style={{ marginTop: 48 }}>
          <Link href="/fotos" className="photo-more">
            Alle foto&apos;s
          </Link>
        </div>
      </div>
    </section>
  );
}
