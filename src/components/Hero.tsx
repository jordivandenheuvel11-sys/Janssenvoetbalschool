import ContactLink from "@/components/contact/ContactLink";
import SiteImage from "@/components/SiteImage";
import { GALLERY } from "@/lib/gallery";

/**
 * Full bleed outdoor hero: brand, outcome headline, one CTA, one proof line.
 */
export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="hero__media" aria-hidden="true">
        <SiteImage
          photo={GALLERY.huddle}
          fill
          priority
          sizes="100vw"
          quality={90}
        />
        <div className="hero__scrim" />
      </div>

      <div className="container hero__content">
        <p className="hero__brand">Janssen Voetbalschool</p>
        <h1 id="hero-heading" className="hero__title hero-heading-gradient">
          Extra training
          <br />
          met echte aandacht
        </h1>
        <p className="hero__sub">
          Individuele voetbaltraining in kleine groepjes naast je club. Voor
          jeugd uit Limburg, op Sportpark Theo Lommen in Velden.
        </p>
        <ContactLink
          href="/proefles-aanvragen"
          type="proefles"
          className="btn btn-secondary btn-lg"
        >
          Proefles aanvragen
        </ContactLink>
        <p className="hero__proof">Gezien bij Omroep Venlo</p>
      </div>
    </section>
  );
}
