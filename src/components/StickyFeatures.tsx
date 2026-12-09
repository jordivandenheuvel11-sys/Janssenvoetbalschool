import Link from "next/link";
import Reveal from "@/components/Reveal";
import { getFullAddressLine } from "@/lib/business";

type StickyFeaturesProps = {
  sectionHeading?: string;
};

const reasons = [
  {
    title: "Individuele aandacht",
    image: "/gallery/g2.jpg",
    imageAlt:
      "Jeugdspeler klaar voor individuele training bij Janssen Voetbalschool in Velden",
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
    title: "Meetbaar resultaat",
    image: "/gallery/g5.jpg",
    imageAlt: "Techniektraining met meerdere ballen op Sportpark Theo Lommen",
    body: (
      <>
        Elke sessie van 60 minuten geef ik een duidelijk doel: beter handelen
        onder druk, sterker in 1 tegen 1, meer zelfvertrouwen in de wedstrijd.
        We bouwen door in vaste blokken. Zie mijn{" "}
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
    title: "Plezier én focus",
    image: "/gallery/g6.jpg",
    imageAlt:
      "Trainingsballen klaar voor een gefocuste sessie bij Janssen Voetbalschool",
    body: (
      <>
        Goede voetballers blijven trainen omdat het leuk is. Mijn aanpak is
        serieus maar toegankelijk: duidelijke feedback, veel balcontact en een
        veilige sfeer op {getFullAddressLine()}. Voor de allerjongsten bied ik
        ook de{" "}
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
    <section
      id="aanpak"
      className="section section-soft"
      aria-labelledby="waarom-heading"
    >
      <div className="container">
        <Reveal style={{ marginBottom: "var(--space-600)" }}>
          <span className="eyebrow">Mijn aanpak</span>
          <h2
            id="waarom-heading"
            className="heading-3"
            style={{ marginBottom: "var(--space-200)", maxWidth: "18ch" }}
          >
            {heading}
          </h2>
          <p
            className="body-3"
            style={{ color: "var(--text-secondary)", maxWidth: "40rem" }}
          >
            Kleine groepjes, heldere doelen en een trainer die meedenkt over jouw
            ontwikkeling naast de club.
          </p>
        </Reveal>

        {reasons.map((item, index) => (
          <Reveal
            key={item.title}
            className={`benefit-row${index % 2 === 1 ? " benefit-row--flip" : ""}`}
          >
            <div className="benefit-row__media">
              <img
                src={item.image}
                alt={item.imageAlt}
                width={800}
                height={600}
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="benefit-row__copy">
              <h3 className="heading-5">{item.title}</h3>
              <p className="body-3">{item.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
