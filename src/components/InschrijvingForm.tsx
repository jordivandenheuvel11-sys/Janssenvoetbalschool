"use client";

import { useState } from "react";
import { isValidEmail } from "@/lib/email";

type InschrijvingFormProps = {
  initialPakket?: string;
};

type FieldErrors = {
  name?: string;
  email?: string;
  message?: string;
};

export default function InschrijvingForm({ initialPakket }: InschrijvingFormProps) {
  const defaultMessage = initialPakket
    ? `Ik wil me inschrijven voor: ${initialPakket}`
    : "Ik wil me inschrijven voor een trainingspakket.";

  const [formData, setFormData] = useState({
    pakket: initialPakket ?? "",
    name: "",
    email: "",
    phone: "",
    message: defaultMessage,
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
    setErrors((current) => ({ ...current, [event.target.name]: undefined }));
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const nextErrors: FieldErrors = {};
    if (formData.name.trim().length < 2) nextErrors.name = "Vul je naam in.";
    if (!isValidEmail(formData.email)) {
      nextErrors.email = "Dit e-mailadres klopt niet. Gebruik een adres zoals naam@voorbeeld.nl.";
    }
    if (formData.message.trim().length < 3) {
      nextErrors.message = "Schrijf kort voor welk pakket je je inschrijft.";
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    try {
      setStatus("submitting");
      const res = await fetch("/api/aanvragen", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "inschrijving",
          pakket: formData.pakket,
          subject: formData.pakket ? `Inschrijving: ${formData.pakket}` : "Inschrijving trainingspakket",
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          message: formData.message,
        }),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      setFormData({
        pakket: initialPakket ?? "",
        name: "",
        email: "",
        phone: "",
        message: defaultMessage,
      });
    } catch {
      setStatus("error");
    }
  };

  return (
    <form className="stack-form" onSubmit={handleSubmit} noValidate>
      <div className="field">
        <label className="field-label" htmlFor="name">
          Naam
        </label>
        <input
          className="field-input"
          id="name"
          name="name"
          autoComplete="name"
          value={formData.name}
          onChange={handleChange}
          aria-invalid={Boolean(errors.name)}
        />
        {errors.name ? <p className="field-error">{errors.name}</p> : null}
      </div>

      <div className="field">
        <label className="field-label" htmlFor="email">
          E-mail
        </label>
        <input
          className="field-input"
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          value={formData.email}
          onChange={handleChange}
          aria-invalid={Boolean(errors.email)}
        />
        {errors.email ? <p className="field-error">{errors.email}</p> : null}
      </div>

      <div className="field">
        <label className="field-label" htmlFor="phone">
          Telefoonnummer
        </label>
        <input
          className="field-input"
          id="phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          value={formData.phone}
          onChange={handleChange}
        />
      </div>

      <div className="field">
        <label className="field-label" htmlFor="message">
          Bericht
        </label>
        <textarea
          className="field-input"
          id="message"
          name="message"
          rows={5}
          value={formData.message}
          onChange={handleChange}
          aria-invalid={Boolean(errors.message)}
        />
        {errors.message ? <p className="field-error">{errors.message}</p> : null}
      </div>

      <button className="btn btn-primary" type="submit" disabled={status === "submitting"}>
        {status === "submitting" ? "Versturen" : "Inschrijving versturen"}
      </button>

      {status === "success" ? (
        <p className="form-success">Verstuurd. Jelte heeft je inschrijving ontvangen.</p>
      ) : null}
      {status === "error" ? (
        <p className="field-error">
          Versturen mislukte. Controleer je verbinding en probeer het opnieuw.
        </p>
      ) : null}
    </form>
  );
}
