import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
import styles from "@/concepts/c2/c2.module.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  axes: ["opsz", "SOFT"],
  display: "swap",
  variable: "--c2-display",
});

const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
  variable: "--c2-body",
});

export const metadata: Metadata = {
  title: "Concept 2 · Lobb's meets Future",
  description: "Concept 2 voor Janssen Voetbalschool: rustig, warm en persoonlijk.",
  robots: { index: false, follow: false },
};

export default function Concept2Layout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className={`${fraunces.variable} ${manrope.variable} ${styles.root}`}>{children}</div>
  );
}
