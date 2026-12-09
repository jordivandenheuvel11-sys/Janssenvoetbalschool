import Link from "next/link";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import { getFullAddressLine } from "@/lib/business";

type StickyFeaturesProps = {
  sectionHeading?: string;
};

const reasons = [
  {
    title: "Individuele aandacht",
    image: "/gallery/g2.jpg",
    imageAlt: "Jeugdspeler klaar voor individuele training bij Janssen Voetbalschool in Velden",
    body: (
      <>
        Bij mij train je niet weg in een grote groep. Ik kijk mee naar jouw
        aanname, dribbelen, passen en schieten, en stuur gericht bij. Zo groeit
        techniek sneller dan bij alleen clubtraining, of je nu uit Velden, Venlo
        of elders in de gemeente komt.
      </>
    ),
  },
  {
    title: "Een doel per sessie",
    image: "/gallery/g5.jpg",
    imageAlt: "Techniektraining met meerdere ballen op Sportpark Theo Lommen",
    body: (
      <>
        Elke sessie van 60 minuten heeft een duidelijk doel: beter handelen
        onder druk, sterker in één tegen één, meer zelfvertrouwen in de
        wedstrijd. We bouwen door in vaste blokken. Zie de{" "}
        <Link href="/pakketten" className="text-link">
          pakketten en tarieven
        </Link>{" "}
        en de{" "}
        <Link href="/trainingen" className="text-link">
          trainingsplanning
        </Link>
        .
      </>
    ),
  },
  {
    title: "Plezier en focus",
    image: "/gallery/g6.jpg",
    imageAlt: "Trainingsballen klaar voor een sessie bij Janssen Voetbalschool",
    body: (
      <>
        Goede voetballers blijven trainen omdat het leuk is. De aanpak is
        serieus en toegankelijk: duidelijke feedback, veel balcontact en een
        veilige sfeer op {getFullAddressLine()}. Voor de allerjongsten is er
        de{" "}
        <Link href="/mini-voetbalschool" className="text-link">
          Mini Voetbalschool
        </Link>{" "}
        (3 t/m 5 jaar).
      </>
    ),
  },
];

export default function StickyFeatures({ sectionHeading }: StickyFeaturesProps) {
  const heading = sectionHeading ?? "Waarom Janssen Voetbalschool?";

  return (
    <section id="aanpak" className="section-block" aria-labelledby="waarom-heading">
      <div className="container">
        <Reveal>
          <p className="eyebrow">Mijn aanpak</p>
          <h2 id="waarom-heading" className="heading-3" style={{ maxWidth: "14ch" }}>
            {heading}
          </h2>
        </Reveal>
        <div className="story-list" style={{ marginTop: 64 }}>
          {reasons.map((reason, index) => (
            <Reveal key={reason.title}>
              <article className={`story-row${index % 2 === 1 ? " is-flip" : ""}`}>
                <div className="story-photo">
                  <Image
                    src={reason.image}
                    alt={reason.imageAlt}
                    fill
                    sizes="(max-width: 960px) 100vw, 560px"
                    quality={75}
                  />
                </div>
                <div className="story-copy">
                  <h3 className="heading-5">{reason.title}</h3>
                  <p className="body-3">{reason.body}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
