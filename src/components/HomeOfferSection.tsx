import Link from "next/link";
import Image from "next/image";
import ContactLink from "@/components/contact/ContactLink";
import Reveal from "@/components/Reveal";
import { BUSINESS, getFullAddressLine } from "@/lib/business";

const audiences = [
  {
    title: "Jeugdspelers naast de club",
    image: "/gallery/g1.jpg",
    imageAlt: "Trainer met jeugdspelers in een kring tijdens training in Velden",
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
    title: "Techniek, één tegen één en spelinzicht",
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
    title: "Mini Voetbalschool, 3 t/m 5 jaar",
    image: "/gallery/g4.jpg",
    imageAlt: "Jonge kinderen met de bal bij Mini Voetbalschool Janssen",
    body: (
      <>
        Voor de allerjongsten is er de{" "}
        <Link href="/mini-voetbalschool" className="text-link">
          Mini Voetbalschool
        </Link>
        : ouder en kind, spelenderwijs wennen aan de bal.
      </>
    ),
  },
];

export default function HomeOfferSection() {
  return (
    <section id="aanbod" className="section-block" aria-labelledby="aanbod-heading">
      <div className="container">
        <Reveal>
          <p className="eyebrow">Mijn training</p>
          <h2 id="aanbod-heading" className="heading-3" style={{ maxWidth: "16ch", marginBottom: 16 }}>
            Voor wie is Janssen Voetbalschool?
          </h2>
          <p className="body-2 muted measure">
            Ik geef extra voetbaltraining in kleine groepjes voor jeugd uit heel
            Limburg. De locatie is Velden, gemeente Venlo. Via Mini ook voor de
            allerjongsten.
          </p>
        </Reveal>

        <div className="story-list" style={{ marginTop: 64 }}>
          {audiences.map((item, index) => (
            <Reveal key={item.title}>
              <article className={`story-row${index % 2 === 1 ? " is-flip" : ""}`}>
                <div className="story-photo">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 960px) 100vw, 560px"
                    quality={75}
                  />
                </div>
                <div className="story-copy">
                  <h3 className="heading-5">{item.title}</h3>
                  <p className="body-3">{item.body}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <p className="body-2 muted" style={{ marginTop: 64, maxWidth: "46ch" }}>
          Vraag een{" "}
          <ContactLink href="/proefles-aanvragen" type="proefles" className="text-link">
            proefles
          </ContactLink>{" "}
          aan. Daarna kies je een blok bij de{" "}
          <Link href="/pakketten" className="text-link">
            pakketten
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
