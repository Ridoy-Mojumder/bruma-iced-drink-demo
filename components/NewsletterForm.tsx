"use client";

import { useState } from "react";

export default function NewsletterForm({ compact = false }: { compact?: boolean }) {
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const email = String(new FormData(e.currentTarget).get("email") || "").trim();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setDone(true);
  };

  if (done) {
    return <p className="newsletter-done" data-testid="newsletter-done">You are on the list — demo only, nothing was sent.</p>;
  }

  return (
    <form className={`newsletter-form${compact ? " compact" : ""}`} onSubmit={onSubmit} noValidate>
      <div className="newsletter-row">
        <label className="sr-only" htmlFor={compact ? "nl-email-footer" : "nl-email"}>Email address</label>
        <input
          id={compact ? "nl-email-footer" : "nl-email"}
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          data-testid={compact ? "newsletter-email-footer" : "newsletter-email"}
        />
        <button type="submit" className="order-btn" data-testid={compact ? "newsletter-submit-footer" : "newsletter-submit"}>
          Join
        </button>
      </div>
      {error && <p className="field-error">{error}</p>}
      <p className="demo-note">Demo newsletter — no email is collected or sent.</p>
    </form>
  );
}
