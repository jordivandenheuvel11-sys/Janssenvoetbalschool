import Image from "next/image";

const STEPS = [
  {
    n: "01",
    title: "Vraag een proefles aan",
    text: "Je stuurt een bericht. Ik plan samen met jou een moment.",
  },
  {
    n: "02",
    title: "Train een uur in Velden",
    text: "Op Sportpark Theo Lommen, in een klein groepje.",
  },
  {
    n: "03",
    title: "Kies een blok lessen",
    text: "Tien lessen, een jaar, of twee kinderen met één trainer.",
  },
];

export default function SessionSteps() {
  return (
    <section className="section-block" aria-labelledby="stappen-heading">
      <div className="container steps-layout">
        <div>
          <p className="eyebrow">Hoe het werkt</p>
          <h2 id="stappen-heading" className="heading-3">
            Drie stappen, dan sta je op het veld.
          </h2>
          <ol className="step-list">
            {STEPS.map((step) => (
              <li key={step.n}>
                <p className="caption-3 nums step-no">{step.n}</p>
                <h3 className="heading-5">{step.title}</h3>
                <p className="body-3 muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
        <figure className="steps-photo">
          <Image
            src="/pitch/avond.jpg"
            alt="Trainer en spelers onder de veldverlichting in Velden"
            fill
            sizes="(max-width: 960px) 100vw, 50vw"
            quality={75}
          />
        </figure>
      </div>
    </section>
  );
}
