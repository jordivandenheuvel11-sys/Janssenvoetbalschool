import Link from "next/link";
import ContactLink from "@/components/contact/ContactLink";
import { FAQ_ITEMS, isFaqLink } from "@/lib/faq";

type FaqSectionProps = {
  showFooterLink?: boolean;
  heading?: string;
  limit?: number;
};

function isFormHref(href: string) {
  return href.startsWith("/contact") || href.startsWith("/proefles-aanvragen");
}

export default function FaqSection({
  showFooterLink = true,
  heading = "Veelgestelde vragen",
  limit,
}: FaqSectionProps) {
  const items = typeof limit === "number" ? FAQ_ITEMS.slice(0, limit) : FAQ_ITEMS;

  return (
    <section id="faq" className="section-block" aria-labelledby="faq-heading">
      <div className="container">
        <p className="eyebrow">Vragen</p>
        <h2 id="faq-heading" className="heading-3" style={{ marginBottom: 16 }}>
          {heading}
        </h2>
        <div className="faq-list">
          {items.map((item) => (
            <article key={item.question} className="faq-row">
              <h3 className="title-1">{item.question}</h3>
              <p className="body-3">
                {item.parts.map((part, i) =>
                  isFaqLink(part) ? (
                    isFormHref(part.href) ? (
                      <ContactLink
                        key={`${item.question}-${i}`}
                        href={part.href}
                        className="text-link"
                      >
                        {part.label}
                      </ContactLink>
                    ) : (
                      <Link key={`${item.question}-${i}`} href={part.href} className="text-link">
                        {part.label}
                      </Link>
                    )
                  ) : (
                    <span key={`${item.question}-${i}`}>{part}</span>
                  ),
                )}
              </p>
            </article>
          ))}
        </div>
        {showFooterLink && (
          <p className="body-5 muted" style={{ marginTop: 32 }}>
            Meer vragen? Bekijk de{" "}
            <Link href="/faq" className="text-link">
              volledige FAQ
            </Link>{" "}
            of{" "}
            <ContactLink href="/contact" type="contact" className="text-link">
              stuur een bericht
            </ContactLink>
            .
          </p>
        )}
      </div>
    </section>
  );
}
