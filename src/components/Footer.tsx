"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import ContactLink from "@/components/contact/ContactLink";
import { BUSINESS, getFullAddressLine, getMapsUrl } from "@/lib/business";

export default function Footer() {
  const pathname = usePathname();

  if (pathname?.startsWith("/studio")) return null;

  const handleHomeClick = (e: React.MouseEvent) => {
    if (pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className="site-footer">
      <div className="site-footer__grid">
        <div>
          <Link href="/" onClick={handleHomeClick} style={{ display: "inline-block", marginBottom: "var(--space-300)" }}>
            <Image
              src="/logo.webp"
              alt="Logo Janssen Voetbalschool"
              width={180}
              height={72}
              sizes="180px"
              quality={95}
              loading="lazy"
              style={{ height: 64, width: "auto", display: "block" }}
            />
          </Link>
          <h3 className="heading-6" style={{ marginBottom: "var(--space-200)" }}>
            {BUSINESS.name}
          </h3>
          <p className="body-6" style={{ color: "rgba(255,255,255,0.65)", maxWidth: 300 }}>
            Professionele voetbaltraining met individuele aandacht, resultaat en
            plezier in het spel.
          </p>
        </div>

        <div>
          <h4 className="title-4" style={{ marginBottom: "var(--space-200)", color: "#ffffff" }}>
            Navigatie
          </h4>
          <ul className="site-footer__list">
            {[
              { name: "Home", href: "/" },
              { name: "Wanneer trainen", href: "/trainingen" },
              { name: "Mini Voetbalschool", href: "/mini-voetbalschool" },
              { name: "Pakketten", href: "/pakketten" },
              { name: "Over ons", href: "/over-ons" },
              { name: "Blog", href: "/blog" },
              { name: "FAQ", href: "/faq" },
            ].map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="body-5">
                  {item.name}
                </Link>
              </li>
            ))}
            <li>
              <ContactLink href="/contact" type="contact" className="body-5">
                Contact
              </ContactLink>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="title-4" style={{ marginBottom: "var(--space-200)", color: "#ffffff" }}>
            Contact
          </h4>
          <ul className="site-footer__list">
            <li className="body-5" style={{ color: "rgba(255,255,255,0.72)" }}>
              {BUSINESS.trainerName}
            </li>
            <li>
              <a href={`tel:${BUSINESS.telephone}`} className="body-5">
                {BUSINESS.telephoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${BUSINESS.email}`} className="body-5">
                {BUSINESS.email}
              </a>
            </li>
            <li>
              <a
                href={getMapsUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="body-5"
              >
                {getFullAddressLine()}
              </a>
            </li>
            <li className="body-5" style={{ color: "rgba(255,255,255,0.55)" }}>
              KvK {BUSINESS.kvk}
            </li>
          </ul>
        </div>
      </div>

      <div className="site-footer__bottom">
        <span>© {new Date().getFullYear()} {BUSINESS.name}</span>
        <div style={{ display: "flex", gap: "var(--space-300)", flexWrap: "wrap" }}>
          <a
            href="https://www.instagram.com/janssenvoetbal/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagram
          </a>
          <a
            href="https://www.tiktok.com/@janssenvoetbalsch"
            target="_blank"
            rel="noopener noreferrer"
          >
            TikTok
          </a>
          <ContactLink href="/proefles-aanvragen" type="proefles">
            Proefles aanvragen
          </ContactLink>
        </div>
      </div>
    </footer>
  );
}
