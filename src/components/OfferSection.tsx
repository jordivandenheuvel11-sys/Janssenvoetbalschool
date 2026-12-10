import Link from "next/link";
import Reveal from "@/components/Reveal";
import SiteImage from "@/components/SiteImage";
import { BUSINESS, getFullAddressLine } from "@/lib/business";
import { GALLERY } from "@/lib/gallery";

const offers = [
  {
    title: "Jeugd naast de club",
    photo: GALLERY.huddle,
    body: (
      <>
        Extra training voor spelers uit {BUSINESS.addressLocality} en gemeente
        Venlo die balvaardigheid, sneller handelen en zelfvertrouwen willen
        versterken. Lees meer over{" "}
        <Link href="/jeugd-voetbaltraining" className="text-link">
          jeugdtraining
        </Link>
        .
      </>
    ),
  },
  {
    title: "Techniek en spelinzicht",
    photo: GALLERY.skill,
    body: (
      <>
        Sessies van 60 minuten op {getFullAddressLine()}, met focus op aannemen,
        dribbelen, passen, schieten en keuzes onder druk. Zie{" "}
        <Link href="/individuele-techniektraining" className="text-link">
          individuele techniektraining
        </Link>
        .
      </>
    ),
  },
  {
    title: "Mini Voetbalschool (3 t/m 5 jaar)",
    photo: GALLERY.action,
    body: (
      <>
        Spelenderwijs wennen aan de bal, samen met een ouder. Alles over de{" "}
        <Link href="/mini-voetbalschool" className="text-link">
          Mini Voetbalschool
        </Link>
        .
      </>
    ),
  },
];

export default function OfferSection() {
  return (
    <section id="aanbod" className="section" aria-labelledby="aanbod-heading">
      <div className="container">
        <Reveal style={{ marginBottom: "var(--space-600)" }}>
          <span className="eyebrow">Voor wie</span>
          <h2
            id="aanbod-heading"
            className="heading-3"
            style={{ marginBottom: "var(--space-200)", maxWidth: "18ch" }}
          >
            Training die past bij de leeftijd en het doel
          </h2>
          <p
            className="body-3"
            style={{ color: "var(--text-secondary)", maxWidth: "40rem" }}
          >
            Van eerste stappen met de bal tot gerichte techniek naast de club.
            Altijd in een kleine setting.
          </p>
        </Reveal>

        {offers.map((item, index) => (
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
