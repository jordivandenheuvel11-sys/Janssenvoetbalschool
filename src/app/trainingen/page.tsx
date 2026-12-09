import { client } from "@/sanity/lib/client";
import { getTodayInAmsterdam } from "@/sanity/lib/today";
import type { Metadata } from "next";
import ContactLink from "@/components/contact/ContactLink";

interface Training {
  _id: string;
  date: string;
  notes?: string;
}

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Trainingsdagen en planning",
  description:
    "Bekijk de planning van de techniektrainingen in Velden, inclusief tijden en locatie op Sportpark Theo Lommen.",
  alternates: { canonical: "/trainingen" },
};

const FIXED_TITLE = "Techniektraining";
const FIXED_GROUPS = [
  { name: "Groep 1", time: "15:30 tot 16:30" },
  { name: "Groep 2", time: "16:45 tot 17:45" },
  { name: "Groep 3", time: "18:00 tot 19:00" },
];
const FIXED_LOCATION = "Sportpark Theo Lommen, Schandeloseweg 1a, 5941 CP Velden";

export default async function TrainingenPage() {
  let trainingen: Training[] = [];

  try {
    trainingen = await client.fetch(
      `*[_type == "training" && date >= $today] | order(date asc) {
        _id,
        date,
        notes
      }`,
      { today: getTodayInAmsterdam() },
    );
  } catch (error) {
    console.error("Failed to fetch trainingen from Sanity:", error);
  }

  return (
    <main>
      <header className="page-intro">
        <div className="page-intro-inner">
          <p className="eyebrow">Planning</p>
          <h1 className="heading-2 text-fade">Trainingsdagen</h1>
          <p className="body-2 muted measure">
            De geplande data voor de techniektrainingen in Velden.
          </p>
        </div>
      </header>

      <div className="container" style={{ paddingBottom: 96 }}>
        {trainingen.length > 0 ? (
          <div className="schedule-list">
            {trainingen.map((training) => {
              const date = new Date(training.date);
              return (
                <article key={training._id} className="schedule-row">
                  <div>
                    <p className="caption-3" style={{ color: "var(--accent-ink)", marginBottom: 8 }}>
                      {date.toLocaleDateString("nl-NL", { weekday: "long" })}
                    </p>
                    <h2 className="heading-4 nums">
                      {date.toLocaleDateString("nl-NL", { day: "numeric", month: "long" })}
                    </h2>
                    <p className="body-5 muted" style={{ marginTop: 8 }}>
                      {FIXED_TITLE}
                    </p>
                  </div>
                  <div>
                    <div className="schedule-groups body-5">
                      {FIXED_GROUPS.map((group) => (
                        <p key={group.name}>
                          <span style={{ color: "var(--accent-ink)", fontWeight: 600 }}>{group.name}</span>{" "}
                          <span className="nums">{group.time}</span>
                        </p>
                      ))}
                      <p style={{ marginTop: 8 }}>
                        <span style={{ color: "var(--accent-ink)", fontWeight: 600 }}>Locatie</span>{" "}
                        {FIXED_LOCATION}
                      </p>
                    </div>
                    {training.notes ? (
                      <p className="schedule-note body-5">{training.notes}</p>
                    ) : null}
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="empty-state">
            <h2 className="heading-5">Geen trainingen op de planning</h2>
            <p className="body-2 muted">
              Er staan nu geen data in de agenda. Vraag een proefles aan, dan plant
              Jelte een moment met je.
            </p>
            <ContactLink href="/proefles-aanvragen" type="proefles" className="btn btn-primary">
              Proefles aanvragen
            </ContactLink>
          </div>
        )}
      </div>
    </main>
  );
}
