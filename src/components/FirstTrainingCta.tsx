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
  imageSrc = "/gallery/g2.jpg",
  type = "proefles",
  subject,
}: FirstTrainingCtaProps) {
  return (
    <section className="final-cta" aria-labelledby="eerste-training-heading">
      <div className="final-cta-copy">
        <h2 id="eerste-training-heading" className="heading-3">
          Klaar voor de eerste training?
        </h2>
        <p className="body-2">{description}</p>
        <ContactLink href={href} type={type} subject={subject} className="btn btn-primary">
          {ctaLabel}
        </ContactLink>
        <p className="caption-2">Eerst een proefles. Daarna kies je een pakket.</p>
      </div>
      <div className="final-cta-photo">
        <img src={imageSrc} alt="" width={1200} height={800} loading="lazy" decoding="async" />
      </div>
    </section>
  );
}
