"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import styles from "./c3.module.css";

const LINKS = [
  { id: "zo-werkt-het", label: "Zo werkt het" },
  { id: "training", label: "Training" },
  { id: "trainers", label: "Trainers" },
  { id: "pakketten", label: "Pakketten" },
  { id: "tijden", label: "Tijden" },
  { id: "vragen", label: "Vragen" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    const targets = LINKS.map((l) => document.getElementById(l.id)).filter(
      (n): n is HTMLElement => !!n,
    );
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);

  return (
    <header className={styles.navWrap}>
      <nav className={styles.nav} aria-label="Hoofdmenu">
        <a href="#top" className={styles.brand} onClick={() => setOpen(false)}>
          <Image src="/logo.webp" alt="" width={186} height={192} className={styles.brandMark} />
          <span className={styles.brandText}>Janssen Voetbalschool</span>
        </a>
        <ul className={styles.navLinks}>
          {LINKS.map((l) => (
            <li key={l.id}>
              <a href={`#${l.id}`} aria-current={active === l.id ? "true" : undefined}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a href="#aanmelden" className={styles.navCta}>
          Aanmelden
        </a>
        <button
          type="button"
          className={`${styles.burger} ${open ? styles.burgerOpen : ""}`}
          aria-expanded={open}
          aria-controls="c3-menu"
          aria-label={open ? "Sluit menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
      </nav>
      <div id="c3-menu" className={`${styles.panel} ${open ? styles.panelOpen : ""}`} aria-hidden={!open}>
        <ul>
          {LINKS.map((l, i) => (
            <li key={l.id} style={{ transitionDelay: open ? `${Math.min(i * 60, 400)}ms` : "0ms" }}>
              <a href={`#${l.id}`} tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>
                {l.label}
              </a>
            </li>
          ))}
          <li style={{ transitionDelay: open ? "400ms" : "0ms" }}>
            <a href="#aanmelden" className={styles.panelCta} tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>
              Proefles aanvragen
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
