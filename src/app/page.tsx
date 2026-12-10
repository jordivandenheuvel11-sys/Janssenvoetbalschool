import Link from "next/link";
import type { Metadata } from "next";
import styles from "./home.module.css";

export const metadata: Metadata = {
  title: "Janssen Voetbalschool · Kies een concept",
  robots: { index: false, follow: false },
};

const CONCEPTS = [
  {
    href: "/concept-1",
    name: "Concept 1 · Puur Lobb's",
    text: "Speels, luid en zelfverzekerd: rood als stevige merkkleur, grote koppen met een knipoog en een bal die overal terugkomt.",
  },
  {
    href: "/concept-2",
    name: "Concept 2 · Lobb's meets Future",
    text: "Rustig, warm en persoonlijk: de trainer staat voorop en ouders voelen zich meteen op hun gemak.",
  },
  {
    href: "/concept-3",
    name: "Concept 3 · Lobb's meets Veo",
    text: "Donker, snel en sportief: grote rode vlakken, grote actiebeelden en een aanmelding in vier korte stappen.",
  },
];

export default function Page() {
  return (
    <main className={styles.page}>
      <h1>Janssen Voetbalschool</h1>
      <p className={styles.lead}>Drie richtingen voor de nieuwe website. Kies er één, of combineer onderdelen.</p>
      <ul className={styles.list}>
        {CONCEPTS.map((c) => (
          <li key={c.href}>
            <Link href={c.href}>
              <span className={styles.name}>{c.name}</span>
              <span>{c.text}</span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
