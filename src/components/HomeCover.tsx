import Image from "next/image";
import ContactLink from "@/components/contact/ContactLink";

const PRESS_URL =
  "https://omroepvenlo.nl/nieuws/artikel/jelte-janssen-19-heeft-zijn-eigen-voetbalschool";

export default function HomeCover() {
  return (
    <section className="cover" aria-labelledby="cover-heading">
      <Image
        className="cover-media"
        src="/pitch/cover.jpg"
        alt="Speler van Janssen Voetbalschool in actie op het verlichte veld in Velden"
        fill
        priority
        sizes="100vw"
        quality={75}
      />
      <div className="cover-scrim" aria-hidden="true" />
      <div className="cover-copy">
        <p className="eyebrow">Janssen Voetbalschool</p>
        <h1 id="cover-heading" className="heading-1 text-fade">
          Extra training
          <br />
          naast de club.
        </h1>
        <p className="body-2 cover-lead">
          Jelte traint jeugdspelers in kleine groepjes op Sportpark Theo Lommen
          in Velden. Een uur, met aandacht voor jouw bal.
        </p>
        <div className="cover-actions">
          <ContactLink href="/proefles-aanvragen" type="proefles" className="btn btn-primary">
            Proefles aanvragen
          </ContactLink>
        </div>
        <p className="caption-2 cover-proof">
          Eerst een proefles. Daarna kies je een pakket.{" "}
          <a href={PRESS_URL} className="text-link">
            Gezien bij Omroep Venlo
          </a>
        </p>
      </div>
    </section>
  );
}
