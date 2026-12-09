"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import ContactLink from "@/components/contact/ContactLink";
import { BUSINESS, getFullAddressLine, getMapsUrl } from "@/lib/business";

const TRAINING_LINKS = [
  { name: "Wanneer trainen", href: "/trainingen" },
  { name: "Mini Voetbalschool", href: "/mini-voetbalschool" },
  { name: "Pakketten", href: "/pakketten" },
  { name: "Training in Limburg", href: "/voetbaltraining-limburg" },
  { name: "Training in Velden", href: "/voetbaltraining-velden" },
  { name: "Training in Venlo", href: "/voetbaltraining-venlo" },
  { name: "Over ons", href: "/over-ons" },
  { name: "Foto's", href: "/fotos" },
  { name: "Veelgestelde vragen", href: "/faq" },
  { name: "Blog", href: "/blog" },
];

export default function Footer() {
  const pathname = usePathname();
  if (pathname?.startsWith("/studio")) return null;

  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <Link href="/" aria-label="Janssen Voetbalschool, naar home">
            <Image
              src="/logo.webp"
              alt=""
              width={160}
              height={56}
              sizes="120px"
              quality={75}
              style={{ height: 56, width: "auto", marginBottom: 24 }}
            />
          </Link>
          <p className="heading-6" style={{ color: "#ffffff", marginBottom: 16 }}>
            {BUSINESS.name}
          </p>
          <p className="body-5 footer-muted" style={{ maxWidth: "36ch" }}>
            Extra training naast de club, in kleine groepjes op Sportpark Theo
            Lommen in Velden. Jelte traint jeugd uit Limburg.
          </p>
        </div>

        <div>
          <p className="caption-3" style={{ marginBottom: 16 }}>
            Training
          </p>
          <ul className="footer-list">
            {TRAINING_LINKS.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="body-5 footer-muted">
                  {item.name}
                </Link>
              </li>
            ))}
            <li>
              <ContactLink href="/contact" type="contact" className="body-5 footer-muted">
                Contact
              </ContactLink>
            </li>
          </ul>
        </div>

        <div>
          <p className="caption-3" style={{ marginBottom: 16 }}>
            Contact
          </p>
          <ul className="footer-list body-5 footer-muted">
            <li>
              <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>
            </li>
            <li>
              <a href={`tel:${BUSINESS.telephone}`}>{BUSINESS.telephoneDisplay}</a>
            </li>
            <li>
              <a href={getMapsUrl()} target="_blank" rel="noopener noreferrer">
                {getFullAddressLine()}
              </a>
            </li>
            <li>KvK {BUSINESS.kvk}</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom caption-4 footer-muted">
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <p>© {new Date().getFullYear()} Janssen Voetbalschool</p>
          <p style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <Link href="/privacy">Privacy</Link>
            <Link href="/voorwaarden">Voorwaarden</Link>
            <a href="https://www.instagram.com/jordivdhvl" target="_blank" rel="noopener noreferrer">
              Website door Jordi van den Heuvel
            </a>
          </p>
        </div>
        <p style={{ display: "flex", gap: 16 }}>
          <a href="https://www.instagram.com/janssenvoetbal/" target="_blank" rel="noopener noreferrer">
            Instagram
          </a>
          <a href="https://www.tiktok.com/@janssenvoetbalsch" target="_blank" rel="noopener noreferrer">
            TikTok
          </a>
        </p>
      </div>
    </footer>
  );
}
