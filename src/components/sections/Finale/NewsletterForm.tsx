"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { newsletter } from "@/data/site";
import styles from "./NewsletterForm.module.css";

type Status = { kind: "idle" } | { kind: "error"; message: string } | { kind: "pending"; message: string } | { kind: "sent"; message: string };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Newsletter sign-up UI. No backend is configured (data/site.ts →
 * newsletter.endpoint is null), so a valid address is NOT stored and the
 * visitor is told so plainly. When an endpoint is added, the form POSTs
 * { email } to it and reports the real outcome.
 */
export default function NewsletterForm() {
  const id = useId();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!EMAIL.test(email.trim())) {
      setStatus({ kind: "error", message: "Please enter a valid email address." });
      return;
    }
    if (!newsletter.endpoint) {
      setStatus({
        kind: "pending",
        message: "Thank you. Sign-ups open soon — the mailing list isn’t connected yet, so your address has not been saved.",
      });
      return;
    }
    setBusy(true);
    try {
      const res = await fetch(newsletter.endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus({ kind: "sent", message: "You’re on the list. Watch your inbox for a confirmation." });
      setEmail("");
    } catch {
      setStatus({ kind: "error", message: "Something went wrong — please try again later." });
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className={styles.form} onSubmit={onSubmit} noValidate>
      <label htmlFor={`${id}-email`} className={styles.label}>
        Email address
      </label>
      <div className={styles.row}>
        <input
          id={`${id}-email`}
          type="email"
          name="email"
          autoComplete="email"
          inputMode="email"
          placeholder="you@example.com"
          className={styles.input}
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status.kind === "error") setStatus({ kind: "idle" });
          }}
          aria-invalid={status.kind === "error"}
          aria-describedby={`${id}-status`}
          required
        />
        <button type="submit" className={styles.submit} disabled={busy}>
          {busy ? "Sending…" : "Join the list"}
        </button>
      </div>
      <div id={`${id}-status`} className={styles.status} role="status" aria-live="polite">
        <AnimatePresence mode="wait">
          {status.kind !== "idle" && (
            <motion.p
              key={status.message}
              className={styles[status.kind]}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
            >
              {status.message}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
      <p className={styles.privacy}>No spam. Your address would be used only for news about the series.</p>
    </form>
  );
}
