"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import styles from "./c3.module.css";
import { GROUPS, SITE } from "@/data/site";

type Status = "idle" | "sending" | "done" | "error";

const KINDS = [
  { id: "jeugd", title: "Jeugd naast de club", text: "Voor spelers die al ergens voetballen" },
  { id: "mini", title: "Mini Voetbalschool", text: "Voor kinderen van 3 t/m 5 jaar, samen met een ouder" },
  { id: "twijfel", title: "Ik weet het nog niet", text: "Prima, we denken graag mee" },
] as const;

const TIMES = [
  ...GROUPS.map((g) => ({ id: g.name, title: g.name, text: g.time })),
  { id: "maakt niet uit", title: "Maakt niet uit", text: "We kijken samen wat past" },
];

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const STEP_TITLES = ["Wie komt er spelen?", "Wanneer past het?", "Hoe bereiken we je?", "Klopt dit?"];

type Data = {
  kind: string;
  child: string;
  age: string;
  time: string;
  name: string;
  email: string;
  phone: string;
  message: string;
};

const EMPTY: Data = { kind: "", child: "", age: "", time: "", name: "", email: "", phone: "", message: "" };

export function SignupFlow() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<Data>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof Data, string>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const heading = useRef<HTMLHeadingElement>(null);
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    heading.current?.focus();
  }, [step, status]);

  const set = (k: keyof Data, v: string) => {
    setData((d) => ({ ...d, [k]: v }));
    setErrors((e) => ({ ...e, [k]: undefined }));
  };

  function validate(s: number) {
    const next: Partial<Record<keyof Data, string>> = {};
    if (s === 0) {
      if (!data.kind) next.kind = "Kies waar je voor komt.";
      if (!data.child.trim()) next.child = "Vul de voornaam van de speler in.";
    }
    if (s === 1 && !data.time) next.time = "Kies een tijdstip, of kies maakt niet uit.";
    if (s === 2) {
      if (!data.name.trim()) next.name = "Vul je naam in.";
      if (!EMAIL.test(data.email.trim())) next.email = "Vul een geldig e-mailadres in, zoals naam@voorbeeld.nl.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  const kindLabel = KINDS.find((k) => k.id === data.kind)?.title ?? "";

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    const message = [
      `Speler: ${data.child.trim()}${data.age.trim() ? ` (${data.age.trim()} jaar)` : ""}`,
      `Aanbod: ${kindLabel}`,
      `Voorkeur tijd: ${data.time}`,
      data.message.trim() ? `Opmerking: ${data.message.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    try {
      const res = await fetch("/api/aanvragen", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "proefles",
          subject: "Proefles aanvraag",
          name: data.name.trim(),
          email: data.email.trim(),
          phone: data.phone.trim(),
          message,
        }),
      });
      if (!res.ok) throw new Error("request failed");
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div className={styles.flow} role="status">
        <h3 ref={heading} tabIndex={-1} className={styles["heading-2"]}>
          Staat genoteerd.
        </h3>
        <p className={styles["body-2"]}>
          Bedankt, {data.name.trim().split(" ")[0]}. We nemen zo snel mogelijk contact op om de proefles van{" "}
          {data.child.trim()} te plannen.
        </p>
      </div>
    );
  }

  return (
    <form className={styles.flow} onSubmit={submit} noValidate>
      <div className={styles.progress} aria-hidden="true">
        {STEP_TITLES.map((t, i) => (
          <span key={t} className={i <= step ? styles.progressOn : ""} />
        ))}
      </div>
      <p className={styles["caption-3"]}>
        Stap {step + 1} van {STEP_TITLES.length}
      </p>
      <h3 ref={heading} tabIndex={-1} className={styles["heading-2"]}>
        {STEP_TITLES[step]}
      </h3>

      {step === 0 && (
        <>
          <fieldset className={styles.choices}>
            <legend className={styles.srOnly}>Waar kom je voor?</legend>
            {KINDS.map((k) => (
              <label key={k.id} className={styles.choice}>
                <input type="radio" name="kind" value={k.id} checked={data.kind === k.id} onChange={() => set("kind", k.id)} />
                <span className={styles["title-2"]}>{k.title}</span>
                <span className={styles["body-5"]}>{k.text}</span>
              </label>
            ))}
            {errors.kind && <p className={styles.fieldError}>{errors.kind}</p>}
          </fieldset>
          <div className={styles.row}>
            <div className={styles.field}>
              <label htmlFor="c3-child">Voornaam speler</label>
              <input id="c3-child" value={data.child} onChange={(e) => set("child", e.target.value)} aria-invalid={!!errors.child} aria-describedby={errors.child ? "c3-child-e" : undefined} />
              {errors.child && <p id="c3-child-e" className={styles.fieldError}>{errors.child}</p>}
            </div>
            <div className={styles.field}>
              <label htmlFor="c3-age">Leeftijd (mag leeg)</label>
              <input id="c3-age" inputMode="numeric" value={data.age} onChange={(e) => set("age", e.target.value)} />
            </div>
          </div>
        </>
      )}

      {step === 1 && (
        <fieldset className={styles.choices}>
          <legend className={styles.srOnly}>Voorkeur voor tijdstip</legend>
          {TIMES.map((t) => (
            <label key={t.id} className={styles.choice}>
              <input type="radio" name="time" value={t.id} checked={data.time === t.id} onChange={() => set("time", t.id)} />
              <span className={styles["title-2"]}>{t.title}</span>
              <span className={styles["body-5"]}>{t.text}</span>
            </label>
          ))}
          <p className={styles["body-5"]}>We trainen op werkdagen. Welke dag precies bespreken we samen.</p>
          {errors.time && <p className={styles.fieldError}>{errors.time}</p>}
        </fieldset>
      )}

      {step === 2 && (
        <>
          <div className={styles.field}>
            <label htmlFor="c3-name">Je naam</label>
            <input id="c3-name" autoComplete="name" value={data.name} onChange={(e) => set("name", e.target.value)} aria-invalid={!!errors.name} aria-describedby={errors.name ? "c3-name-e" : undefined} />
            {errors.name && <p id="c3-name-e" className={styles.fieldError}>{errors.name}</p>}
          </div>
          <div className={styles.field}>
            <label htmlFor="c3-email">E-mail</label>
            <input id="c3-email" type="email" autoComplete="email" value={data.email} onChange={(e) => set("email", e.target.value)} aria-invalid={!!errors.email} aria-describedby={errors.email ? "c3-email-e" : undefined} />
            {errors.email && <p id="c3-email-e" className={styles.fieldError}>{errors.email}</p>}
          </div>
          <div className={styles.field}>
            <label htmlFor="c3-phone">Telefoon (mag leeg)</label>
            <input id="c3-phone" type="tel" autoComplete="tel" value={data.phone} onChange={(e) => set("phone", e.target.value)} />
          </div>
        </>
      )}

      {step === 3 && (
        <>
          <dl className={styles.summary}>
            <div><dt>Speler</dt><dd>{data.child}{data.age ? `, ${data.age} jaar` : ""}</dd></div>
            <div><dt>Aanbod</dt><dd>{kindLabel}</dd></div>
            <div><dt>Voorkeur</dt><dd>{data.time}</dd></div>
            <div><dt>Contact</dt><dd>{data.name}, {data.email}{data.phone ? `, ${data.phone}` : ""}</dd></div>
          </dl>
          <div className={styles.field}>
            <label htmlFor="c3-message">Nog iets dat we moeten weten? (mag leeg)</label>
            <textarea id="c3-message" rows={3} value={data.message} onChange={(e) => set("message", e.target.value)} />
          </div>
        </>
      )}

      <div className={styles.flowActions}>
        {step > 0 && (
          <button type="button" className={styles.btnGhost} onClick={() => setStep(step - 1)}>
            Terug
          </button>
        )}
        {step < 3 ? (
          <button
            key="next"
            type="button"
            className={styles.btnLarge}
            onClick={() => validate(step) && setStep(step + 1)}
          >
            Volgende
          </button>
        ) : (
          <button key="send" type="submit" className={styles.btnLarge} disabled={status === "sending"}>
            {status === "sending" ? "Aanvraag wordt verstuurd" : "Proefles aanvragen"}
          </button>
        )}
      </div>
      {status === "error" && (
        <p className={styles.formError} role="alert">
          Versturen is niet gelukt. Probeer het zo nog eens, of bel {SITE.phoneDisplay}.
        </p>
      )}
    </form>
  );
}
