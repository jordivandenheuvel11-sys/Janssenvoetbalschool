import Link from "next/link";
import Reveal from "@/components/Reveal";
import { BUSINESS, getFullAddressLine } from "@/lib/business";

const audiences = [
  {
    title: "Jeugdspelers naast de club",
    image: "/gallery/g1.jpg",
    imageAlt: "Trainer met jeugdspelers in een huddle tijdens training in Velden",
    body: (
      <>
        Ik train spelers uit {BUSINESS.addressLocality} en gemeente Venlo die
        naast clubtraining extra willen werken aan balvaardigheid, sneller
        handelen en meer zelfvertrouwen in de wedstrijd. Persoonlijke aandacht,
        geen grote groep. Lees meer over{" "}
        <Link href="/jeugd-voetbaltraining" className="text-link">
          jeugdtraining
        </Link>
        .
      </>
    ),
  },
  {
    title: "Techniek, 1 tegen 1 en spelinzicht",
    image: "/gallery/g3.jpg",
    imageAlt:
      "Jeugdspeler met de bal tijdens individuele techniektraining op Sportpark Theo Lommen",
    body: (
      <>
        Mijn sessies duren 60 minuten, met focus op aannemen, dribbelen, passen,
        schieten en keuzes onder druk. Op {getFullAddressLine()}. Bekijk mijn{" "}
        <Link href="/trainingen" className="text-link">
          trainingsplanning
        </Link>{" "}
        en{" "}
        <Link href="/individuele-techniektraining" className="text-link">
          individuele techniektraining
        </Link>
        .
      </>
    ),
  },
  {
    title: "Mini Voetbalschool (3 t/m 5 jaar)",
    image: "/gallery/g4.jpg",
    imageAlt: "Jonge kinderen met de bal bij Mini Voetbalschool Janssen",
    body: (
      <>
        Voor de allerjongsten bied ik de{" "}
        <Link href="/mini-voetbalschool" className="text-link">
          Mini Voetbalschool
        </Link>
        : ouder en kind, spelenderwijs wennen aan de bal in een veilige sfeer.
      </>
    ),
  },
];

export default function HomeOfferSection() {
  return (
    <section
      id="aanbod"
      className="section"
      aria-labelledby="aanbod-heading"
    >
      <div className="container">
        <Reveal style={{ marginBottom: "var(--space-600)" }}>
          <span className="eyebrow">Mijn training</span>
          <h2
            id="aanbod-heading"
            className="heading-3"
            style={{ marginBottom: "var(--space-200)", maxWidth: "18ch" }}
          >
            Voor wie is Janssen Voetbalschool?
          </h2>
          <p
            className="body-3"
            style={{ color: "var(--text-secondary)", maxWidth: "40rem" }}
          >
            Extra voetbaltraining in kleine groepjes voor jeugd uit heel Limburg
            (locatie Velden, Venlo), en via Mini ook voor de allerjongsten.
          </p>
        </Reveal>

        {audiences.map((item, index) => (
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
