import Link from "next/link";
import ContactLink from "@/components/contact/ContactLink";
import Reveal from "@/components/Reveal";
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
    <section id="faq" className="section" aria-labelledby="faq-heading">
      <div className="container">
        <div style={{ maxWidth: 720 }}>
          <Reveal>
            <span className="eyebrow">FAQ</span>
            <h2
              id="faq-heading"
              className="heading-3"
              style={{ marginBottom: "var(--space-500)" }}
            >
              {heading}
            </h2>
          </Reveal>

          <div className="faq-list">
            {items.map((item) => (
              <Reveal key={item.question} className="faq-item" as="div">
                <details>
                  <summary>{item.question}</summary>
                  <div className="faq-answer body-6">
                    {item.parts.map((part, index) => {
                      if (!isFaqLink(part)) {
                        return <span key={index}>{part}</span>;
                      }
                      if (isFormHref(part.href)) {
                        return (
                          <ContactLink
                            key={index}
                            href={part.href}
                            type={part.href.includes("proefles") ? "proefles" : "contact"}
                            className="text-link"
                          >
                            {part.label}
                          </ContactLink>
                        );
                      }
                      return (
                        <Link key={index} href={part.href} className="text-link">
                          {part.label}
                        </Link>
                      );
                    })}
                  </div>
                </details>
              </Reveal>
            ))}
          </div>

          {showFooterLink && (
            <Reveal style={{ marginTop: "var(--space-400)" }}>
              <Link href="/faq" className="text-link body-4">
                Bekijk alle vragen
              </Link>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
