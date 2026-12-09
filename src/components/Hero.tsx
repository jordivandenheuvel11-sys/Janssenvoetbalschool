"use client";

import ContactLink from "@/components/contact/ContactLink";

const PRESS_URL =
  "https://omroepvenlo.nl/nieuws/artikel/jelte-janssen-19-heeft-zijn-eigen-voetbalschool";

export default function Hero() {
  return (
    <section className="hero-split">
      <div className="hero-copy">
        <p className="eyebrow">Sportpark Theo Lommen, Velden</p>
        <h1 className="heading-1 text-fade">
          Individuele
          <br />
          voetbaltraining
          <br />
          in Velden
        </h1>
        <p className="body-2">
          Extra training naast je club, in kleine groepjes. Voor jeugd uit
          Limburg, bij Jelte Janssen.
        </p>
        <div className="hero-actions">
          <ContactLink href="/proefles-aanvragen" type="proefles" className="btn btn-primary">
            Proefles aanvragen
          </ContactLink>
        </div>
        <p className="caption-2 hero-proof">
          De proefles is gratis.{" "}
          <a className="text-link" href={PRESS_URL} target="_blank" rel="noopener noreferrer">
            Gezien bij Omroep Venlo
          </a>
          .
        </p>
      </div>
      <figure className="hero-figure">
        <img
          src="/gallery/g1.jpg"
          alt="Jeugdspelers in een kring met hun trainer op het veld in Velden"
          width={1600}
          height={1067}
          fetchPriority="high"
          decoding="async"
        />
      </figure>
    </section>
  );
}
