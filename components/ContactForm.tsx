"use client";
import { useState } from "react";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form); // Placeholder for future API usage
    setSent(true);
    form.reset();
    setTimeout(() => setSent(false), 6000);
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="name">Nom*</label>
          <input id="name" name="name" required aria-required="true" />
        </div>
        <div className="field">
          <label htmlFor="email">Email*</label>
          <input id="email" name="email" type="email" required aria-required="true" />
        </div>
      </div>
      <div className="field" style={{ marginTop: 8 }}>
        <label htmlFor="subject">Objet*</label>
        <input id="subject" name="subject" required aria-required="true" />
      </div>
      <div className="field" style={{ marginTop: 8 }}>
        <label htmlFor="message">Message*</label>
        <textarea id="message" name="message" rows={6} required aria-required="true" />
      </div>
      <div style={{ marginTop: 12, display: 'flex', alignItems: 'center', gap: 16 }}>
        <button type="submit" className="btn">Envoyer</button>
        {sent && <span style={{ color: 'var(--color-accent)', fontWeight: 600 }}>Message envoyé (simulation)</span>}
      </div>
    </form>
  );
}
