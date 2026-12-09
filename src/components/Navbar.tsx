"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import ContactLink from "@/components/contact/ContactLink";

const LINKS = [
  { href: "/mini-voetbalschool", label: "Mini Voetbalschool" },
  { href: "/trainingen", label: "Wanneer trainen" },
  { href: "/pakketten", label: "Pakketten" },
  { href: "/over-ons", label: "Over ons" },
  { href: "/fotos", label: "Foto's" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  if (pathname?.startsWith("/studio")) return null;

  const isCurrent = (href: string) => pathname === href;

  return (
    <>
      <nav className="nav-shell" id="main-navbar" aria-label="Hoofdmenu">
        <div className="nav-bar">
          <Link href="/" className="nav-logo" aria-label="Janssen Voetbalschool, naar home">
            <Image
              src="/logo.webp"
              alt=""
              width={160}
              height={50}
              sizes="80px"
              quality={75}
            />
          </Link>

          <div className="nav-links">
            {LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`nav-link${isCurrent(item.href) ? " is-active" : ""}`}
                aria-current={isCurrent(item.href) ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}
            <ContactLink
              href="/contact"
              type="contact"
              className={`nav-link${pathname === "/contact" ? " is-active" : ""}`}
            >
              Contact
            </ContactLink>
          </div>

          <ContactLink href="/proefles-aanvragen" type="proefles" className="btn btn-primary">
            Proefles aanvragen
          </ContactLink>

          <button
            type="button"
            className={`nav-toggle${open ? " is-open" : ""}`}
            aria-label={open ? "Menu sluiten" : "Menu openen"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>

      {open && (
        <div className="nav-panel" id="mobile-menu">
          {LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={isCurrent(item.href) ? "is-active" : undefined}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <ContactLink href="/contact" type="contact" onClick={() => setOpen(false)}>
            Contact
          </ContactLink>
          <ContactLink
            href="/proefles-aanvragen"
            type="proefles"
            className="btn btn-primary"
            onClick={() => setOpen(false)}
          >
            Proefles aanvragen
          </ContactLink>
        </div>
      )}
    </>
  );
}
