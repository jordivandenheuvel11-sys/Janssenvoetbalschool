import Link from "next/link";
import ContactLink from "@/components/contact/ContactLink";
import PageIntro from "@/components/PageIntro";
import { BUSINESS, getFullAddressLine, getMapsUrl } from "@/lib/business";

export type LocalGuideRelated = { href: string; label: string };

type LocalGuideLayoutProps = {
  eyebrow: string;
  title: string;
  lead: string;
  children: React.ReactNode;
  related?: LocalGuideRelated[];
};

export default function LocalGuideLayout({
  eyebrow,
  title,
  lead,
  children,
  related = [],
}: LocalGuideLayoutProps) {
  return (
    <main>
      <PageIntro eyebrow={eyebrow} title={title} lead={lead} />
      <article className="prose">
        {children}

        <aside style={{ marginTop: 64 }}>
          <h2>Locatie en contact</h2>
          <p>
            <a href={getMapsUrl()} target="_blank" rel="noopener noreferrer" className="text-link">
              {getFullAddressLine()}
            </a>
          </p>
          <p>
            <a href={`tel:${BUSINESS.telephone}`}>{BUSINESS.telephoneDisplay}</a>
            {" · "}
            <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>
          </p>
          <p className="caption-2">
            KvK {BUSINESS.kvk} · Trainer {BUSINESS.trainerName}
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 24 }}>
            <ContactLink href="/proefles-aanvragen" type="proefles" className="btn btn-primary">
              Proefles aanvragen
            </ContactLink>
            <Link href="/pakketten" className="btn btn-secondary">
              Bekijk pakketten
            </Link>
          </div>
        </aside>

        {related.length > 0 && (
          <nav aria-label="Gerelateerd" style={{ marginTop: 48 }}>
            <h2>Meer over training in de regio</h2>
            <ul>
              {related.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-link">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </article>
    </main>
  );
}
