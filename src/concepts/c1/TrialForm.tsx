"use client";

import { useState, type FormEvent } from "react";
import styles from "./c1.module.css";

type Status = "idle" | "sending" | "done" | "error";
type Errors = Partial<Record<"name" | "email" | "phone", string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function TrialForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const phone = String(form.get("phone") ?? "").trim();
    const message = String(form.get("message") ?? "").trim();

    const next: Errors = {};
    if (!name) next.name = "Vul de naam in.";
    if (!EMAIL.test(email)) next.email = "Vul een geldig e-mailadres in, zoals naam@voorbeeld.nl.";
    setErrors(next);
    if (Object.keys(next).length) return;

    setStatus("sending");
    try {
      const res = await fetch("/api/aanvragen", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "proefles",
          subject: "Proefles aanvraag",
          name,
          email,
          phone,
          message: message || "Ik wil graag een proefles aanvragen.",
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
      <div className={styles.formDone} role="status">
        <p className={styles["heading-4"]}>Top, je aanvraag is binnen.</p>
        <p className={styles["body-3"]}>We nemen zo snel mogelijk contact op om samen een moment te plannen.</p>
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={onSubmit} noValidate>
      <div className={styles.field}>
        <label htmlFor="c1-name">Naam van ouder of speler</label>
        <input id="c1-name" name="name" autoComplete="name" required aria-invalid={!!errors.name} aria-describedby={errors.name ? "c1-name-e" : undefined} />
        {errors.name && <p id="c1-name-e" className={styles.fieldError}>{errors.name}</p>}
      </div>
      <div className={styles.field}>
        <label htmlFor="c1-email">E-mail</label>
        <input id="c1-email" name="email" type="email" autoComplete="email" required aria-invalid={!!errors.email} aria-describedby={errors.email ? "c1-email-e" : undefined} />
        {errors.email && <p id="c1-email-e" className={styles.fieldError}>{errors.email}</p>}
      </div>
      <div className={styles.field}>
        <label htmlFor="c1-phone">Telefoon (mag leeg)</label>
        <input id="c1-phone" name="phone" type="tel" autoComplete="tel" />
      </div>
      <div className={styles.field}>
        <label htmlFor="c1-message">Wil je iets kwijt? (mag leeg)</label>
        <textarea id="c1-message" name="message" rows={3} />
      </div>
      <button type="submit" className={styles.btnLarge} disabled={status === "sending"}>
        {status === "sending" ? "Aanvraag wordt verstuurd" : "Proefles aanvragen"}
      </button>
      {status === "error" && (
        <p className={styles.formError} role="alert">
          Versturen is niet gelukt. Probeer het zo nog eens, of bel +31 6 11250476.
        </p>
      )}
    </form>
  );
}
