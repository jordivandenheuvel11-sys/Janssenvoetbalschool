import ContactLink from "@/components/contact/ContactLink";
import type { ContactAanvraagType } from "@/components/contact/ContactModalContext";
import SiteImage from "@/components/SiteImage";
import { GALLERY, type GalleryPhoto } from "@/lib/gallery";

type FirstTrainingCtaProps = {
  description: string;
  href: string;
  ctaLabel: string;
  photo?: GalleryPhoto;
  type?: ContactAanvraagType;
  subject?: string;
};

export default function FirstTrainingCta({
  description,
  href,
  ctaLabel,
  photo = GALLERY.action,
  type = "proefles",
  subject,
}: FirstTrainingCtaProps) {
  return (
    <section className="cta-band" aria-labelledby="eerste-training-heading">
      <div className="cta-band__media" aria-hidden="true">
        <SiteImage photo={photo} fill sizes="100vw" quality={80} />
      </div>
      <div className="cta-band__scrim" />
      <div className="container">
        <div className="cta-band__inner" style={{ margin: 0 }}>
          <h2
            id="eerste-training-heading"
            className="heading-3"
            style={{ marginBottom: "var(--space-200)" }}
          >
            Klaar voor de eerste training?
          </h2>
          <p
            className="body-3"
            style={{
              marginBottom: "var(--space-400)",
              color: "rgba(255,255,255,0.82)",
              maxWidth: "34rem",
              paddingRight: "4rem",
            }}
          >
            {description}
          </p>
          <ContactLink
            href={href}
            type={type}
            subject={subject}
            className="btn btn-secondary btn-lg"
          >
            {ctaLabel}
          </ContactLink>
          <p
            className="caption-2"
            style={{ marginTop: "var(--space-300)", color: "rgba(255,255,255,0.55)" }}
          >
            Eerst een proefles. Daarna pas een pakket kiezen.
          </p>
        </div>
      </div>
    </section>
  );
}
