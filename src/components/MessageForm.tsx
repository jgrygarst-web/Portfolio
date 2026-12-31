"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/content/site";
import type { Content } from "@/content/types";

export function MessageForm({ c }: { c: Content }) {
  const [opening, setOpening] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const message = String(form.get("message") ?? "").trim();
    const subject = `Portfolio: ${name || "nová zpráva"}`;
    const body = `${message}\n\n${name}\n${email}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpening(true);
    window.setTimeout(() => setOpening(false), 2800);
  }

  return (
    <form className="message-form" onSubmit={handleSubmit}>
      <div className="message-form__intro">
        <h3>{c.contact.formTitle}</h3>
        <p>{c.contact.formLead}</p>
      </div>
      <div className="message-form__fields">
        <label>
          <span>{c.contact.formName}</span>
          <input name="name" type="text" autoComplete="name" required placeholder={c.contact.formNamePlaceholder} />
        </label>
        <label>
          <span>{c.contact.formEmail}</span>
          <input name="email" type="email" autoComplete="email" required placeholder={c.contact.formEmailPlaceholder} />
        </label>
        <label className="message-form__message">
          <span>{c.contact.formMessage}</span>
          <textarea name="message" rows={4} required placeholder={c.contact.formMessagePlaceholder} />
        </label>
        <div className="message-form__submit">
          <button className="btn btn-primary" type="submit">
            {opening ? c.contact.formOpening : c.contact.formSubmit}
          </button>
          <p className="message-form__note" aria-live="polite">
            {c.contact.formNote}
          </p>
        </div>
      </div>
    </form>
  );
}
