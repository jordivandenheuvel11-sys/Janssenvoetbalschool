"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import ContactLink from "@/components/contact/ContactLink";

const NAV_LINKS = [
  { name: "Mini Voetbalschool", href: "/mini-voetbalschool" },
  { name: "Wanneer trainen", href: "/trainingen" },
  { name: "Pakketten", href: "/pakketten" },
  { name: "Over ons", href: "/over-ons" },
  { name: "Contact", href: "/contact", contact: true as const },
];

export default function Navbar() {
  const [isVisible, setIsVisible] = useState(true);
  const [mounted, setMounted] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const lastScrollY = useRef(0);
  const pathname = usePathname();

  useEffect(() => {
    setMounted(true);
    const mq = window.matchMedia("(max-width: 968px)");
    const sync = () => {
      setIsMobile(mq.matches);
      if (!mq.matches) setIsMenuOpen(false);
    };
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = Math.max(0, window.scrollY);
      if (isMenuOpen) setIsMenuOpen(false);

      if (currentScrollY < 80) {
        setIsVisible(true);
        lastScrollY.current = currentScrollY;
        return;
      }

      const diff = currentScrollY - lastScrollY.current;
      if (diff > 16) {
        setIsVisible(false);
        lastScrollY.current = currentScrollY;
      } else if (diff < -16) {
        setIsVisible(true);
        lastScrollY.current = currentScrollY;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isMenuOpen]);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  if (!mounted || pathname?.startsWith("/studio")) return null;

  const handleHomeClick = (e: React.MouseEvent) => {
    setIsMenuOpen(false);
    if (pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const isActive = (href: string) =>
    pathname === href || (href !== "/" && pathname?.startsWith(href));

  return (
    <>
      <nav
        id="main-navbar"
        className={`site-nav${isVisible || isMenuOpen ? "" : " is-hidden"}`}
        aria-label="Hoofdnavigatie"
      >
        <div className="site-nav__bar">
          <Link href="/" onClick={handleHomeClick} aria-label="Home Janssen Voetbalschool">
            <Image
              src="/logo.webp"
              alt="Janssen Voetbalschool"
              width={140}
              height={44}
              sizes="140px"
              quality={95}
              style={{ height: 40, width: "auto", display: "block" }}
            />
          </Link>

          {!isMobile && (
            <div className="site-nav__links">
              {NAV_LINKS.map((link) =>
                link.contact ? (
                  <ContactLink
                    key={link.href}
                    href={link.href}
                    type="contact"
                    className={`site-nav__link${isActive(link.href) ? " is-active" : ""}`}
                  >
                    {link.name}
                  </ContactLink>
                ) : (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`site-nav__link${isActive(link.href) ? " is-active" : ""}`}
                    aria-current={isActive(link.href) ? "page" : undefined}
                  >
                    {link.name}
                  </Link>
                ),
              )}
              <ContactLink
                href="/proefles-aanvragen"
                type="proefles"
                className="btn btn-secondary btn-sm"
              >
                Proefles aanvragen
              </ContactLink>
            </div>
          )}

          {isMobile && (
            <button
              type="button"
              className={`site-nav__toggle${isMenuOpen ? " is-open" : ""}`}
              aria-label={isMenuOpen ? "Menu sluiten" : "Menu openen"}
              aria-expanded={isMenuOpen}
              onClick={() => setIsMenuOpen((open) => !open)}
            >
              <span className="site-nav__toggle-lines" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
            </button>
          )}
        </div>
      </nav>

      {isMobile && isMenuOpen && (
        <div className="site-nav__panel" role="dialog" aria-modal="true" aria-label="Menu">
          {NAV_LINKS.map((link) =>
            link.contact ? (
              <ContactLink
                key={link.href}
                href={link.href}
                type="contact"
                className="site-nav__panel-link"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </ContactLink>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                className="site-nav__panel-link"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </Link>
            ),
          )}
          <ContactLink
            href="/proefles-aanvragen"
            type="proefles"
            className="site-nav__panel-link"
            onClick={() => setIsMenuOpen(false)}
            style={{ color: "var(--action-primary)" }}
          >
            Proefles aanvragen
          </ContactLink>
        </div>
      )}
    </>
  );
}
