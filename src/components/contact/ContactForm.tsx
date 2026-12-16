"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { contactPage as c } from "@/data/contact";
import { inquiryTypes, limits, validateContact, type ContactInput, type ContactResponse, type FieldErrors } from "@/lib/contact/validate";
import styles from "./ContactForm.module.css";

type Status = "idle" | "sending" | "success" | "error";

const empty: ContactInput = { name: "", email: "", subject: "", inquiryType: "", message: "", organization: "" };

/** Field order for the error summary and for moving focus to the first problem. */
const order: (keyof ContactInput)[] = ["inquiryType", "subject", "message", "name", "email", "organization"];

const newId = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;

/**
 * The contact form, written as a letter: what it is about, a subject line,
 * "Dear Stephen," and the message on ruled paper, then who it is from.
 *
 * Honest by construction: the success state appears only when the server
 * answers `{ ok: true }`, which it does only after the email provider has
 * accepted the message. Every other outcome says plainly that the message
 * has not been sent. The button locks while sending, and each form fill
 * carries an id so a repeated request is never delivered twice.
 */
export default function ContactForm({ privacyHref }: { privacyHref: string | null }) {
  /** Asked of the server on load; null until it answers. The server checks again on every send. */
  const [configured, setConfigured] = useState<boolean | null>(null);
  const [values, setValues] = useState<ContactInput>(empty);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof ContactInput, boolean>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverMessage, setServerMessage] = useState("");
  const [sentTo, setSentTo] = useState("");
  const [showSummary, setShowSummary] = useState(false);

  const formRef = useRef<HTMLFormElement>(null);
  const summaryRef = useRef<HTMLDivElement>(null);
  const alertRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);
  const startedAt = useRef(0);
  const submissionId = useRef("");
  const honeypot = useRef<HTMLInputElement>(null);
  /** Set synchronously, so rapid repeat clicks cannot start a second request before React re-renders. */
  const inFlight = useRef(false);

  useEffect(() => {
    startedAt.current = Date.now();
    submissionId.current = newId();
    const ctrl = new AbortController();
    fetch("/api/contact", { signal: ctrl.signal, cache: "no-store" })
      .then((r) => r.json())
      .then((d: { configured?: unknown }) => setConfigured(d.configured === true))
      .catch(() => {});
    return () => ctrl.abort();
  }, []);

  useEffect(() => {
    if (status === "success") successRef.current?.focus();
    if (status === "error") alertRef.current?.focus();
  }, [status]);

  const fieldError = (k: keyof ContactInput) => (touched[k] || showSummary ? errors[k] : undefined);

  const update = (k: keyof ContactInput, v: string) => {
    const next = { ...values, [k]: v };
    setValues(next);
    // Re-check as they type once a field has been visited, so errors clear as soon as they are fixed.
    if (touched[k] || showSummary) {
      const r = validateContact(next);
      setErrors(r.ok ? {} : r.errors);
    }
  };

  const blur = (k: keyof ContactInput) => {
    setTouched((t) => ({ ...t, [k]: true }));
    const r = validateContact(values);
    setErrors(r.ok ? {} : r.errors);
  };

  const focusField = (k: keyof ContactInput) => {
    const el = formRef.current?.querySelector<HTMLElement>(k === "inquiryType" ? `input[name="inquiryType"]` : `[name="${k}"]`);
    el?.focus();
  };

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (inFlight.current) return; // already on its way

    const r = validateContact(values);
    if (!r.ok) {
      setErrors(r.errors);
      setShowSummary(true);
      setStatus("idle");
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }

    setErrors({});
    setShowSummary(false);
    setServerMessage("");
    setStatus("sending");
    inFlight.current = true;

    let res: Response;
    try {
      res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          startedAt: startedAt.current,
          submissionId: submissionId.current,
          company_url: honeypot.current?.value ?? "",
        }),
      });
    } catch {
      inFlight.current = false;
      setServerMessage("We couldn’t reach the website’s server. Please check your connection and try again. Your message has not been sent.");
      setStatus("error");
      return;
    }

    const data = (await res.json().catch(() => null)) as ContactResponse | null;
    inFlight.current = false;
    if (res.ok && data?.ok === true) {
      setSentTo(r.data.email);
      setStatus("success");
      return;
    }

    if (data && !data.ok && data.code === "validation" && data.errors) {
      setErrors(data.errors);
      setShowSummary(true);
      setStatus("idle");
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }

    const retry = data && !data.ok && data.retryAfter ? ` (You can try again in about ${Math.max(1, Math.ceil(data.retryAfter / 60))} minute${data.retryAfter > 60 ? "s" : ""}.)` : "";
    setServerMessage((data && !data.ok ? data.message : "Something went wrong on our side. Your message has not been sent. Please try again later.") + retry);
    setStatus("error");
  }

  function reset() {
    setValues(empty);
    setErrors({});
    setTouched({});
    setShowSummary(false);
    setServerMessage("");
    setStatus("idle");
    startedAt.current = Date.now();
    submissionId.current = newId();
  }

  if (status === "success") {
    return (
      <div className={`${styles.sheet} ${styles.success}`}>
        <p className={styles.kicker}>{c.success.label}</p>
        <h2 ref={successRef} tabIndex={-1} className={styles.successTitle}>
          {c.success.title}
        </h2>
        <p className={styles.successText}>
          {c.success.text} <strong>{sentTo}</strong>.
        </p>
        <button type="button" className={styles.again} onClick={reset}>
          {c.success.again}
        </button>
      </div>
    );
  }

  const sending = status === "sending";
  const summaryItems = order.filter((k) => errors[k]);
  const desc = (k: keyof ContactInput, hint?: boolean) => [hint ? `${k}-hint` : "", fieldError(k) ? `${k}-error` : ""].filter(Boolean).join(" ") || undefined;

  const err = (k: keyof ContactInput) =>
    fieldError(k) ? (
      <p id={`${k}-error`} className={styles.error}>
        {fieldError(k)}
      </p>
    ) : null;

  return (
    <form ref={formRef} className={styles.sheet} onSubmit={onSubmit} noValidate aria-busy={sending} aria-label="Contact form" aria-describedby="form-note">
      {configured === false && (
        <p className={styles.notice} role="note">
          {c.notConfigured}
        </p>
      )}

      {showSummary && summaryItems.length > 0 && (
        <div ref={summaryRef} className={styles.summary} tabIndex={-1} role="alert" aria-labelledby="summary-title">
          <p id="summary-title" className={styles.summaryTitle}>
            {c.form.errorSummary}
          </p>
          <ul>
            {summaryItems.map((k) => (
              <li key={k}>
                <a
                  href={`#${k === "inquiryType" ? "inquiry-legend" : k}`}
                  onClick={(e) => {
                    e.preventDefault();
                    focusField(k);
                  }}
                >
                  {errors[k]}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      {status === "error" && serverMessage && (
        <div ref={alertRef} className={styles.alert} tabIndex={-1} role="alert">
          {serverMessage}
        </div>
      )}

      <p id="form-note" className={styles.note}>
        {c.form.requiredNote}
      </p>

      {/* What it is about */}
      <fieldset className={styles.types} aria-describedby={fieldError("inquiryType") ? "inquiryType-error" : undefined} aria-invalid={!!fieldError("inquiryType") || undefined}>
        <legend id="inquiry-legend" className={styles.legend}>
          {c.form.fields.inquiryType}
        </legend>
        <div className={styles.typeGrid}>
          {inquiryTypes.map((t) => (
            <label key={t.value} className={styles.type}>
              <input
                type="radio"
                name="inquiryType"
                value={t.value}
                checked={values.inquiryType === t.value}
                onChange={(e) => {
                  update("inquiryType", e.target.value);
                  setTouched((x) => ({ ...x, inquiryType: true }));
                }}
                required
              />
              <span>{t.label}</span>
            </label>
          ))}
        </div>
        {err("inquiryType")}
      </fieldset>

      {/* Subject line */}
      <div className={`${styles.field} ${styles.subject}`}>
        <label htmlFor="subject" className={styles.label}>
          {c.form.fields.subject}
        </label>
        <input
          id="subject"
          name="subject"
          type="text"
          className={styles.input}
          value={values.subject}
          maxLength={limits.subject.max}
          onChange={(e) => update("subject", e.target.value)}
          onBlur={() => blur("subject")}
          aria-invalid={!!fieldError("subject") || undefined}
          aria-describedby={desc("subject")}
          required
        />
        {err("subject")}
      </div>

      {/* The letter */}
      <div className={styles.field}>
        <label htmlFor="message" className={styles.label}>
          {c.form.fields.message}
        </label>
        <p className={styles.salutation} aria-hidden="true">
          {c.form.salutation}
        </p>
        <textarea
          id="message"
          name="message"
          className={styles.textarea}
          rows={9}
          value={values.message}
          maxLength={limits.message.max}
          onChange={(e) => update("message", e.target.value)}
          onBlur={() => blur("message")}
          aria-invalid={!!fieldError("message") || undefined}
          aria-describedby={desc("message", true)}
          required
        />
        <p id="message-hint" className={styles.count} aria-live={values.message.length > limits.message.max - 300 ? "polite" : "off"}>
          {values.message.length.toLocaleString("en-US")} / {limits.message.max.toLocaleString("en-US")}
        </p>
        {err("message")}
      </div>

      {/* From */}
      <p className={styles.signOff} aria-hidden="true">
        {c.form.signOff}
      </p>
      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor="name" className={styles.label}>
            {c.form.fields.name}
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            className={styles.input}
            value={values.name}
            maxLength={limits.name.max}
            onChange={(e) => update("name", e.target.value)}
            onBlur={() => blur("name")}
            aria-invalid={!!fieldError("name") || undefined}
            aria-describedby={desc("name")}
            required
          />
          {err("name")}
        </div>
        <div className={styles.field}>
          <label htmlFor="email" className={styles.label}>
            {c.form.fields.email}
          </label>
          <input
            id="email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            spellCheck={false}
            className={styles.input}
            value={values.email}
            maxLength={limits.email.max}
            onChange={(e) => update("email", e.target.value)}
            onBlur={() => blur("email")}
            aria-invalid={!!fieldError("email") || undefined}
            aria-describedby={desc("email", true)}
            required
          />
          <p id="email-hint" className={styles.hint}>
            {c.form.hints.email}
          </p>
          {err("email")}
        </div>
      </div>
      <div className={styles.field}>
        <label htmlFor="organization" className={styles.label}>
          {c.form.fields.organization} <span className={styles.optional}>({c.form.fields.optional})</span>
        </label>
        <input
          id="organization"
          name="organization"
          type="text"
          autoComplete="organization"
          className={styles.input}
          value={values.organization}
          maxLength={limits.organization.max}
          onChange={(e) => update("organization", e.target.value)}
          onBlur={() => blur("organization")}
          aria-invalid={!!fieldError("organization") || undefined}
          aria-describedby={desc("organization", true)}
        />
        <p id="organization-hint" className={styles.hint}>
          {c.form.hints.organization}
        </p>
        {err("organization")}
      </div>

      {/* Leave empty: a trap for automated submissions, hidden from people and assistive technology. */}
      <div className={styles.trap} aria-hidden="true">
        <label htmlFor="company_url">Leave this field empty</label>
        <input ref={honeypot} id="company_url" name="company_url" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>

      <div className={styles.privacy}>
        <p className={styles.privacyTitle}>{c.privacy.title}</p>
        <p>
          {c.privacy.text}{" "}
          {privacyHref ? (
            <Link href={privacyHref}>Read the privacy policy.</Link>
          ) : (
            <span>{c.privacy.policyPending}</span>
          )}
        </p>
      </div>

      <div className={styles.actions}>
        <button type="submit" className={styles.submit} disabled={sending} aria-disabled={sending}>
          <span className={styles.submitLabel}>{sending ? c.form.sending : c.form.submit}</span>
          {sending ? <span className={styles.spinner} aria-hidden="true" /> : <span className={styles.arrow} aria-hidden="true" />}
        </button>
        <p className="sr-only" role="status" aria-live="polite">
          {sending ? "Sending your message." : ""}
        </p>
      </div>
    </form>
  );
}
