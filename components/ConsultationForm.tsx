"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { SERVICES, SITE_CONTACT } from "@/lib/services";

interface ConsultationFormProps {
  defaultProgram?: string;
}

interface FieldErrors {
  name?: string;
  phone?: string;
}

const CONSULTATION_ENDPOINT =
  "https://script.google.com/macros/s/AKfycbzLX_tedsTBSs_w3CXGYLNdJgf4-QlYYeqPUAU0aNPE8A9Bvlw5R0w_k7upu36MHQgBdQ/exec";

const CONSULTATION_TYPES = [
  "Phone Call Consultation — ₹800",
  "WhatsApp Chat Consultation — ₹500",
] as const;

export function ConsultationForm({
  defaultProgram = SERVICES[0].title,
}: ConsultationFormProps) {
  const formId = useId();
  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [consultType, setConsultType] = useState<string>(CONSULTATION_TYPES[0]);
  const [goal, setGoal] = useState(defaultProgram);
  const [bestTime, setBestTime] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submissionError, setSubmissionError] = useState("");

  function validate(): FieldErrors {
    const nextErrors: FieldErrors = {};
    if (!name.trim()) {
      nextErrors.name = "Enter your full name so we know how to address you.";
    }
    const digits = phone.replace(/\D/g, "");
    if (!/^\+?[\d\s()-]+$/.test(phone.trim()) || digits.length < 10 || digits.length > 15) {
      nextErrors.phone =
        "Enter a valid WhatsApp number (e.g. +91 98765 43210).";
    }
    return nextErrors;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting || submitted) return;
    setSubmissionError("");
    const nextErrors = validate();
    setErrors(nextErrors);

    if (nextErrors.name) {
      nameRef.current?.focus();
      return;
    }
    if (nextErrors.phone) {
      phoneRef.current?.focus();
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch(CONSULTATION_ENDPOINT, {
        method: "POST",
        credentials: "omit",
        body: new URLSearchParams({
          name: name.trim(),
          phone: phone.trim(),
          consultType,
          goal,
          bestTime: bestTime.trim(),
        }),
      });
      if (!response.ok || (await response.json()).ok !== true) {
        throw new Error("The submission was not confirmed.");
      }
      setSubmitted(true);
    } catch {
      setSubmissionError("We couldn’t confirm your request. You can send it directly on WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  }

  const prefilledWhatsapp = `${SITE_CONTACT.whatsappPrimaryUrl}?text=${encodeURIComponent(
    `Hi Sarath, I'm ${name.trim() || "interested in a consultation"} (${phone.trim() || "WhatsApp"}). I'd like to book a ${consultType} for ${goal}.${bestTime.trim() ? ` Best time to reach me: ${bestTime.trim()}.` : ""}`
  )}`;

  return (
    <form className="booking-form" onSubmit={handleSubmit} noValidate>
      <h3>Book your consultation</h3>

      <label htmlFor={`${formId}-name`}>
        Your name
        <input
          ref={nameRef}
          id={`${formId}-name`}
          name="name"
          placeholder="e.g. Priya Sharma…"
          autoComplete="name"
          maxLength={120}
          required
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? `${formId}-name-err` : undefined}
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
          }}
        />
        {errors.name && (
          <span id={`${formId}-name-err`} className="field-error" role="alert">
            {errors.name}
          </span>
        )}
      </label>

      <label htmlFor={`${formId}-phone`}>
        WhatsApp number
        <input
          ref={phoneRef}
          id={`${formId}-phone`}
          name="phone"
          type="tel"
          inputMode="tel"
          placeholder="+91 98765 43210…"
          autoComplete="tel"
          required
          aria-invalid={Boolean(errors.phone)}
          aria-describedby={errors.phone ? `${formId}-phone-err` : undefined}
          value={phone}
          onChange={(e) => {
            setPhone(e.target.value);
            if (errors.phone) {
              setErrors((prev) => ({ ...prev, phone: undefined }));
            }
          }}
        />
        {errors.phone && (
          <span id={`${formId}-phone-err`} className="field-error" role="alert">
            {errors.phone}
          </span>
        )}
      </label>

      <label htmlFor={`${formId}-type`}>
        Consultation type
        <select
          id={`${formId}-type`}
          name="consultType"
          value={consultType}
          onChange={(e) => setConsultType(e.target.value)}
        >
          {CONSULTATION_TYPES.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </label>

      <label htmlFor={`${formId}-goal`}>
        What would you like help with?
        <select
          id={`${formId}-goal`}
          name="goal"
          value={goal}
          onChange={(e) => setGoal(e.target.value)}
        >
          {SERVICES.map((service) => (
            <option key={service.slug} value={service.title}>
              {service.title}
            </option>
          ))}
        </select>
      </label>

      <label htmlFor={`${formId}-time`}>
        Best time to call
        <input
          id={`${formId}-time`}
          name="bestTime"
          placeholder="e.g. Weekdays after 6 pm…"
          autoComplete="off"
          maxLength={200}
          value={bestTime}
          onChange={(e) => setBestTime(e.target.value)}
        />
      </label>

      <button className="btn btn-primary" type="submit" disabled={submitting || submitted}>
        {submitted ? "Request Received" : submitting ? "Sending…" : "Request Consultation"}
      </button>

      {submissionError && (
        <p className="field-error" role="alert">
          {submissionError}{" "}
          <a href={prefilledWhatsapp} target="_blank" rel="noopener noreferrer">
            Send on WhatsApp
          </a>
        </p>
      )}

      {submitted && (
        <p className="form-ok" role="status" aria-live="polite">
          Thank you{name.trim() ? `, ${name.trim()}` : ""}! I’ll message you on
          WhatsApp shortly. You can also{" "}
          <a
            href={prefilledWhatsapp}
            target="_blank"
            rel="noopener noreferrer"
            style={{ fontWeight: 700, color: "var(--leaf)" }}
          >
            send this straight to WhatsApp
          </a>
          .
        </p>
      )}
      <small>I’ll only use your number to reach out about your consultation.</small>
    </form>
  );
}
