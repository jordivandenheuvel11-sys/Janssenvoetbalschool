"use client";

import Image from "next/image";
import Reveal from "@/components/Reveal";
import { TRAINERS } from "@/lib/trainers";

type TrainersSectionProps = {
  eyebrow?: string;
  heading?: string;
  intro?: string;
  background?: string;
  topPadding?: boolean;
  asPageTitle?: boolean;
};

export default function TrainersSection({
  eyebrow = "Het team",
  heading = "Aangenaam",
  intro = "Jelte, Rik en Wout. Het team achter de trainingen op Sportpark Theo Lommen.",
  background = "var(--surface-primary)",
  topPadding = false,
  asPageTitle = false,
}: TrainersSectionProps) {
  const HeadingTag = asPageTitle ? "h1" : "h2";

  return (
    <section
      id="trainers"
      className="section"
      aria-labelledby="trainers-heading"
      style={{
        backgroundColor: background,
        paddingTop: topPadding ? "calc(var(--space-900) + var(--navbar-offset))" : undefined,
      }}
    >
      <div className="container">
        <Reveal style={{ marginBottom: "var(--space-600)", maxWidth: "40rem" }}>
          <span className="eyebrow">{eyebrow}</span>
          <HeadingTag
            id="trainers-heading"
            className="heading-3"
            style={{ marginBottom: "var(--space-200)" }}
          >
            {heading}
          </HeadingTag>
          <p className="body-3" style={{ color: "var(--text-secondary)" }}>
            {intro}
          </p>
        </Reveal>

        <ul className="trainers-grid">
          {TRAINERS.map((trainer) => (
            <Reveal key={trainer.id} as="li">
              <div className="trainers-photo">
                <Image
                  src={trainer.image}
                  alt={trainer.imageAlt}
                  fill
                  sizes="(max-width: 640px) 30vw, 280px"
                  quality={90}
                  style={{ objectFit: "cover" }}
                />
              </div>
              <h3 className="heading-6 trainers-name">{trainer.name}</h3>
              <p className="body-5 trainers-role">{trainer.role}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
