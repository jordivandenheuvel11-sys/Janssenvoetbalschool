import { client } from "@/sanity/lib/client";
import { getTodayInAmsterdam } from "@/sanity/lib/today";
import type { Metadata } from "next";

interface Training {
  _id: string;
  date: string;
  notes?: string;
}

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Trainingsdagen en planning",
  description:
    "Bekijk de planning van onze techniektrainingen in Velden: 16:00 tot 17:00 (1 op 2), 17:00 tot 18:00 en 18:00 tot 19:00 (3 groepen) op Sportpark Theo Lommen.",
  alternates: { canonical: "/trainingen" },
};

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

  const FIXED_TITLE = "Techniektraining";
  const FIXED_SLOTS = [
    { time: "16:00 tot 17:00", label: "1 op 2" },
    { time: "17:00 tot 18:00", label: "3 groepen" },
    { time: "18:00 tot 19:00", label: "3 groepen" },
  ];
  const FIXED_LOCATION =
    "Sportpark Theo Lommen, Schandeloseweg 1a, 5941 CP Velden";

  return (
    <main
      style={{
        backgroundColor: "var(--surface-inverse)",
        minHeight: "100vh",
        color: "#ffffff",
      }}
    >
      <div
        className="container"
        style={{
          paddingTop: "calc(var(--space-900) + var(--navbar-offset))",
          paddingBottom: "var(--space-800)",
        }}
      >
        <div style={{ marginBottom: "var(--space-700)", maxWidth: "var(--measure)" }}>
          <span className="eyebrow">Planning</span>
          <h1 className="heading-2 hero-heading-gradient" style={{ marginBottom: "var(--space-200)" }}>
            Trainingsdagen
          </h1>
          <p className="body-3" style={{ color: "rgba(255,255,255,0.65)" }}>
            Bekijk hieronder de geplande data voor onze techniektrainingen.
          </p>
        </div>

        {trainingen.length > 0 ? (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
              gap: "var(--space-300)",
            }}
          >
            {trainingen.map((training) => (
              <article
                key={training._id}
                style={{
                  backgroundColor: "var(--surface-inverse-soft)",
                  borderRadius: "var(--radius-2xl)",
                  padding: "var(--space-400)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <span className="caption-3" style={{ color: "var(--action-primary)", marginBottom: "var(--space-100)" }}>
                  {new Date(training.date).toLocaleDateString("nl-NL", {
                    weekday: "long",
                  })}
                </span>
                <h2 className="heading-5" style={{ marginBottom: "var(--space-75)" }}>
                  {new Date(training.date).toLocaleDateString("nl-NL", {
                    day: "numeric",
                    month: "long",
                  })}
                </h2>
                <p className="title-3" style={{ opacity: 0.8, marginBottom: "var(--space-300)" }}>
                  {FIXED_TITLE}
                </p>

                <div
                  style={{
                    marginTop: "auto",
                    paddingTop: "var(--space-300)",
                    borderTop: "1px solid rgba(255,255,255,0.08)",
                    display: "flex",
                    flexDirection: "column",
                    gap: "var(--space-75)",
                  }}
                >
                  {FIXED_SLOTS.map((slot) => (
                    <p key={slot.time} className="body-5" style={{ color: "rgba(255,255,255,0.82)" }}>
                      <span style={{ color: "var(--action-primary)", fontWeight: 600 }}>
                        {slot.time}:
                      </span>{" "}
                      {slot.label}
                    </p>
                  ))}
                  <p className="body-6" style={{ marginTop: "var(--space-75)", color: "rgba(255,255,255,0.65)" }}>
                    <span style={{ color: "var(--action-primary)", fontWeight: 600 }}>Locatie:</span>{" "}
                    {FIXED_LOCATION}
                  </p>

                  {training.notes && (
                    <div
                      style={{
                        marginTop: "var(--space-200)",
                        padding: "var(--space-200)",
                        backgroundColor: "rgba(196, 30, 58, 0.12)",
                        borderRadius: "var(--radius-lg)",
                        border: "1px solid rgba(196, 30, 58, 0.24)",
                      }}
                    >
                      <strong className="caption-3" style={{ color: "var(--action-primary)", display: "block", marginBottom: "var(--space-50)" }}>
                        Opmerking
                      </strong>
                      <p className="body-6">{training.notes}</p>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div style={{ padding: "var(--space-800) 0" }}>
            <p className="body-3" style={{ color: "rgba(255,255,255,0.45)" }}>
              Er zijn momenteel geen trainingen gepland. Kom binnenkort terug.
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
