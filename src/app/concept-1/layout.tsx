import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import styles from "@/concepts/c1/c1.module.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
  variable: "--c1-font",
});

export const metadata: Metadata = {
  title: "Concept 1 · Puur Lobb's",
  description: "Concept 1 voor Janssen Voetbalschool: speels, warm en zelfverzekerd.",
  robots: { index: false, follow: false },
};

export default function Concept1Layout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <div className={`${bricolage.variable} ${styles.root}`}>{children}</div>;
}
