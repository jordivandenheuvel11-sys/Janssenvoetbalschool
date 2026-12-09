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
  eyebrow = "Over ons",
  heading = "Aangenaam.",
  intro = "Jelte, Rik en Wout. Het team achter de trainingen op Sportpark Theo Lommen.",
  background = "#ffffff",
  topPadding = false,
  asPageTitle = false,
}: TrainersSectionProps) {
  const HeadingTag = asPageTitle ? "h1" : "h2";

  return (
    <section
      id="trainers"
      className="section-block"
      aria-labelledby="trainers-heading"
      style={{
        backgroundColor: background,
        paddingTop: topPadding ? 128 : undefined,
      }}
    >
      <div className="container">
        <Reveal>
          <div className="measure" style={{ marginBottom: 48 }}>
            <p className="eyebrow">{eyebrow}</p>
            <HeadingTag id="trainers-heading" className={asPageTitle ? "heading-2 text-fade" : "heading-3"}>
              {heading}
            </HeadingTag>
            <p className="body-2 muted" style={{ marginTop: 16 }}>
              {intro}
            </p>
          </div>
        </Reveal>

        <ul className="trainers-grid">
          {TRAINERS.map((trainer) => (
            <li key={trainer.id} className="trainers-card">
              <div className="trainers-photo">
                <Image
                  src={trainer.image}
                  alt={trainer.imageAlt}
                  fill
                  sizes="(max-width: 960px) 100vw, 380px"
                  quality={75}
                  style={{ objectFit: "cover", objectPosition: "center top" }}
                />
              </div>
              <p className="trainers-name">{trainer.name}</p>
              <p className="trainers-role">{trainer.role}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
