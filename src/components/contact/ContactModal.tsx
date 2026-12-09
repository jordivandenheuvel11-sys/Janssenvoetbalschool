"use client";

import React, { useEffect, useId, useState } from "react";
import type { ContactAanvraagType } from "./ContactModalContext";
import { isValidEmail } from "@/lib/email";

export type ContactModalProps = {
  open: boolean;
  onClose: () => void;
  initialType?: ContactAanvraagType;
  initialSubject?: string;
  initialMessage?: string;
};

const TYPE_OPTIONS: {
  value: ContactAanvraagType;
  label: string;
  hint: string;
}[] = [
  {
    value: "proefles",
    label: "Proefles aanvragen",
    hint: "Plan een eerste training",
  },
  {
    value: "mini-voetbalschool",
    label: "Mini Voetbalschool",
    hint: "Voor 3 tot 5 jaar",
  },
  {
    value: "contact",
    label: "Stel een vraag",
    hint: "Algemeen contact",
  },
];

const DEFAULT_SUBJECT: Record<ContactAanvraagType, string> = {
  proefles: "Proefles aanvraag",
  "mini-voetbalschool": "Mini Voetbalschool",
  contact: "",
};

const TOTAL_STEPS = 3;

export default function ContactModal({
  open,
  onClose,
  initialType,
  initialSubject,
  initialMessage,
}: ContactModalProps) {
  const titleId = useId();
  const [step, setStep] = useState(1);
  const [type, setType] = useState<ContactAanvraagType>(initialType ?? "proefles");
  const [formData, setFormData] = useState({
    subject: initialSubject ?? DEFAULT_SUBJECT[initialType ?? "proefles"],
    name: "",
    email: "",
    phone: "",
    message: initialMessage ?? "",
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  useEffect(() => {
    if (!open) return;
    setStep(1);
    setStatus("idle");
    const nextType = initialType ?? "proefles";
    setType(nextType);
    setFormData({
      subject: initialSubject ?? DEFAULT_SUBJECT[nextType],
      name: "",
      email: "",
      phone: "",
      message: initialMessage ?? "",
    });
  }, [open, initialType, initialSubject, initialMessage]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const selectType = (next: ContactAanvraagType) => {
    setType(next);
    setFormData((prev) => ({
      ...prev,
      subject:
        prev.subject.trim() === "" || Object.values(DEFAULT_SUBJECT).includes(prev.subject)
          ? DEFAULT_SUBJECT[next]
          : prev.subject,
    }));
  };

  const emailInvalid = formData.email.trim().length > 0 && !isValidEmail(formData.email);
  const canContinueStep2 = formData.name.trim().length > 1 && isValidEmail(formData.email);
  const canSubmit =
    formData.message.trim().length > 2 &&
    (formData.subject.trim().length > 0 || type !== "contact");

  const handleSubmit = async () => {
    try {
      setStatus("submitting");
      const res = await fetch("/api/aanvragen", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type,
          subject: formData.subject || DEFAULT_SUBJECT[type],
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          message: formData.message,
        }),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      setStep(4);
    } catch {
      setStatus("error");
    }
  };

  const topic =
    type === "proefles" ? "proefles" : type === "mini-voetbalschool" ? "Mini-aanvraag" : "vraag";

  return (
    <div className="contact-overlay" role="presentation" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="contact-dialog"
        onClick={(event) => event.stopPropagation()}
      >
        <button type="button" className="contact-close" onClick={onClose} aria-label="Sluiten">
          <span />
          <span />
        </button>

        {status !== "success" ? (
          <div className="contact-progress">
            <p className="caption-3">
              Stap {Math.min(step, TOTAL_STEPS)} van {TOTAL_STEPS}
            </p>
            <div className="contact-steps" aria-hidden="true">
              {Array.from({ length: TOTAL_STEPS }, (_, index) => (
                <span key={index} className={index < step ? "is-on" : undefined} />
              ))}
            </div>
          </div>
        ) : null}

        {step === 1 ? (
          <>
            <h2 id={titleId} className="heading-4">
              Waarmee kan ik je helpen?
            </h2>
            <p className="body-5 muted contact-lead">
              Kies wat het beste past. Daarna vul je je gegevens in.
            </p>
            <div className="contact-choices">
              {TYPE_OPTIONS.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  className={`contact-choice${type === option.value ? " is-active" : ""}`}
                  onClick={() => selectType(option.value)}
                >
                  <span className="title-3">{option.label}</span>
                  <span className="caption-2 muted">{option.hint}</span>
                </button>
              ))}
            </div>
            <div className="contact-actions">
              <button type="button" className="btn btn-ghost" onClick={onClose}>
                Annuleren
              </button>
              <button type="button" className="btn btn-primary" onClick={() => setStep(2)}>
                Verder
              </button>
            </div>
          </>
        ) : null}

        {step === 2 ? (
          <>
            <h2 id={titleId} className="heading-4">
              Jouw gegevens
            </h2>
            <p className="body-5 muted contact-lead">
              Zodat ik je snel kan bereiken over je {topic}.
            </p>
            <div className="contact-fields">
              <div className="field">
                <label htmlFor="contact-name" className="field-label">
                  Naam
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="field-input"
                />
              </div>
              <div className="field">
                <label htmlFor="contact-email" className="field-label">
                  E-mail
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`field-input${emailInvalid ? " is-invalid" : ""}`}
                />
                {emailInvalid ? (
                  <p className="field-error">
                    Dit e-mailadres klopt niet. Gebruik een adres zoals naam@voorbeeld.nl.
                  </p>
                ) : null}
              </div>
              <div className="field">
                <label htmlFor="contact-phone" className="field-label">
                  Telefoonnummer
                </label>
                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  className="field-input"
                />
              </div>
            </div>
            <div className="contact-actions is-split">
              <button type="button" className="btn btn-ghost" onClick={() => setStep(1)}>
                Terug
              </button>
              <button
                type="button"
                className="btn btn-primary"
                disabled={!canContinueStep2}
                onClick={() => setStep(3)}
              >
                Verder
              </button>
            </div>
          </>
        ) : null}

        {step === 3 ? (
          <>
            <h2 id={titleId} className="heading-4">
              Je bericht
            </h2>
            <p className="body-5 muted contact-lead">
              Vertel kort wat je zoekt. Ik reageer zo snel mogelijk.
            </p>
            <div className="contact-fields">
              <div className="field">
                <label htmlFor="contact-subject" className="field-label">
                  Onderwerp
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleChange}
                  className="field-input"
                />
              </div>
              <div className="field">
                <label htmlFor="contact-message" className="field-label">
                  Bericht
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  className="field-input"
                />
              </div>
            </div>
            {status === "error" ? (
              <p className="field-error" style={{ marginTop: 16 }}>
                Versturen mislukte. Controleer je verbinding en probeer het opnieuw.
              </p>
            ) : null}
            <div className="contact-actions is-split">
              <button type="button" className="btn btn-ghost" onClick={() => setStep(2)}>
                Terug
              </button>
              <button
                type="button"
                className="btn btn-primary"
                disabled={!canSubmit || status === "submitting"}
                onClick={handleSubmit}
              >
                {status === "submitting" ? "Versturen" : "Verstuur bericht"}
              </button>
            </div>
          </>
        ) : null}

        {step === 4 && status === "success" ? (
          <>
            <h2 id={titleId} className="heading-4">
              Ik heb je bericht.
            </h2>
            <p className="body-2 muted contact-lead">
              Je aanvraag is verstuurd. Ik neem zo snel mogelijk contact met je op.
            </p>
            <button type="button" className="btn btn-primary" onClick={onClose}>
              Sluiten
            </button>
          </>
        ) : null}
      </div>
    </div>
  );
}
