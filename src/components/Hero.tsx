import ContactLink from "@/components/contact/ContactLink";

/**
 * Full bleed photo hero: brand, one outcome headline, one supporting line, one CTA.
 */
export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="hero__media" aria-hidden="true">
        <picture>
          <source
            type="image/webp"
            srcSet="/hero-studio-glow.webp 1376w, /hero-studio-glow-1920.webp 1920w"
            sizes="100vw"
          />
          <img
            src="/hero-studio-glow.jpg"
            alt=""
            width={1920}
            height={1072}
            fetchPriority="high"
            decoding="async"
          />
        </picture>
        <div className="hero__scrim" />
      </div>

      <div className="container hero__content">
        <span className="hero__brand">Janssen Voetbalschool</span>
        <h1 id="hero-heading" className="hero__title hero-heading-gradient">
          Meer zelfvertrouwen
          <br />
          op het veld
        </h1>
        <p className="hero__sub">
          Extra voetbaltraining in kleine groepjes naast je club. Voor jeugd uit Limburg, op Sportpark Theo Lommen in Velden.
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
