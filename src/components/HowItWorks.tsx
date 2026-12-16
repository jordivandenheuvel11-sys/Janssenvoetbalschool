import Reveal from "@/components/Reveal";

const STEPS = [
  {
    index: "01",
    title: "Vraag een proefles aan",
    body: "Vertel kort de leeftijd, club en wat jullie willen verbeteren. Ik plan een moment op Sportpark Theo Lommen in Velden.",
  },
  {
    index: "02",
    title: "Train in een klein groepje",
    body: "Sessies van 60 minuten met veel balcontact. Focus op aannemen, dribbelen, passen, schieten en keuzes onder druk.",
  },
  {
    index: "03",
    title: "Kies een traject dat past",
    body: "Na de proefles kies je een blok of jaarpakket. We bouwen door op vaste doelen, zichtbaar in de wedstrijd.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="hoe-het-werkt"
      className="section"
      aria-labelledby="hoe-heading"
    >
      <div className="container">
        <Reveal>
          <span className="eyebrow">Hoe het werkt</span>
          <h2
            id="hoe-heading"
            className="heading-3"
            style={{ marginBottom: "var(--space-200)", maxWidth: "16ch" }}
          >
            Van eerste bericht tot vaste progressie
          </h2>
          <p
            className="body-3"
            style={{
              color: "var(--text-secondary)",
              maxWidth: "40rem",
              marginBottom: "var(--space-600)",
            }}
          >
            Een heldere route voor ouders en spelers die naast de club extra
            willen trainen.
          </p>
        </Reveal>

        <div className="steps">
          {STEPS.map((step) => (
            <Reveal key={step.index} className="step">
              <span className="step__index">{step.index}</span>
              <h3 className="heading-6">{step.title}</h3>
              <p className="body-6">{step.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
