"use client";

import ContactLink from "@/components/contact/ContactLink";
import type { ContactAanvraagType } from "@/components/contact/ContactModalContext";

type FirstTrainingCtaProps = {
  description: string;
  href: string;
  ctaLabel: string;
  imageSrc?: string;
  type?: ContactAanvraagType;
  subject?: string;
};

export default function FirstTrainingCta({
  description,
  href,
  ctaLabel,
  imageSrc = "/gallery/g1.jpg",
  type = "proefles",
  subject,
}: FirstTrainingCtaProps) {
  return (
    <section className="cta-band" aria-labelledby="eerste-training-heading">
      <img
        src={imageSrc}
        alt=""
        aria-hidden="true"
        width={1600}
        height={1067}
        loading="lazy"
        decoding="async"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          zIndex: 0,
        }}
      />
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
        </div>
      </div>
    </section>
  );
}
