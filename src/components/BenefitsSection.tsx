import Link from "next/link";
import Reveal from "@/components/Reveal";
import SiteImage from "@/components/SiteImage";
import { GALLERY } from "@/lib/gallery";
import { getFullAddressLine } from "@/lib/business";

const benefits = [
  {
    title: "Persoonlijke aandacht in een klein groepje",
    photo: GALLERY.waiting,
    body: (
      <>
        Geen verdwijnen in de massa. Ik kijk mee naar jouw techniek en stuur
        gericht bij, zodat vooruitgang voelbaar wordt naast de club.
      </>
    ),
  },
  {
    title: "Duidelijke doelen per sessie van 60 minuten",
    photo: GALLERY.confident,
    body: (
      <>
        Elke training heeft focus: aannemen, 1 tegen 1, passen, schieten of
        keuzes onder druk. We bouwen door in blokken. Bekijk de{" "}
        <Link href="/pakketten" className="text-link">
          pakketten
        </Link>{" "}
        en de{" "}
        <Link href="/trainingen" className="text-link">
          planning
        </Link>
        .
      </>
    ),
  },
  {
    title: "Plezier, focus en een veilige sfeer",
    photo: GALLERY.action,
    body: (
      <>
        Serieus trainen blijft leuk. Veel balcontact, heldere feedback en een
        veilige setting op {getFullAddressLine()}. Voor 3 t/m 5 jaar is er de{" "}
        <Link href="/mini-voetbalschool" className="text-link">
          Mini Voetbalschool
        </Link>
        .
      </>
    ),
  },
];

export default function BenefitsSection() {
  return (
    <section
      id="aanpak"
      className="section section-soft"
      aria-labelledby="voordelen-heading"
    >
      <div className="container">
        <Reveal style={{ marginBottom: "var(--space-600)" }}>
          <span className="eyebrow">Wat je ervan merkt</span>
          <h2
            id="voordelen-heading"
            className="heading-3"
            style={{ marginBottom: "var(--space-200)", maxWidth: "16ch" }}
          >
            Drie redenen waarom ouders en spelers blijven komen
          </h2>
          <p
            className="body-3"
            style={{ color: "var(--text-secondary)", maxWidth: "40rem" }}
          >
            Geen vage beloftes. Concrete uitkomsten die je terugziet in training
            en wedstrijd.
          </p>
        </Reveal>

        {benefits.map((item, index) => (
          <Reveal
            key={item.title}
            className={`benefit-row${index % 2 === 1 ? " benefit-row--flip" : ""}`}
          >
            <div className="benefit-row__media">
              <SiteImage
                photo={item.photo}
                fill
                sizes="(max-width: 968px) 100vw, 520px"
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
