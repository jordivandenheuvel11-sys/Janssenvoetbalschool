import type { Metadata } from "next";
import { Archivo, Public_Sans } from "next/font/google";
import styles from "@/concepts/c3/c3.module.css";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
  variable: "--c3-display",
});

const publicSans = Public_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--c3-body",
});

export const metadata: Metadata = {
  title: "Concept 3 · Lobb's meets Veo",
  description: "Concept 3 voor Janssen Voetbalschool: sportief, actief en stap voor stap aanmelden.",
  robots: { index: false, follow: false },
};

export default function Concept3Layout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className={`${archivo.variable} ${publicSans.variable} ${styles.root}`}>{children}</div>
  );
}
