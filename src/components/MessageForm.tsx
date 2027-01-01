"use client";

import { useState, type FormEvent } from "react";
import type { Content } from "@/content/types";

export function MessageForm({
  contact,
  emailAddress,
}: {
  contact: Content["contact"];
  emailAddress: string;
}) {
  const [opening, setOpening] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const message = String(form.get("message") ?? "").trim();
    const subject = `Portfolio: ${name || contact.formTitle}`;
    const body = `${message}\n\n${name}\n${email}`;
    window.location.href = `mailto:${emailAddress}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpening(true);
    window.setTimeout(() => setOpening(false), 2800);
  }

  return (
    <form className="message-form" onSubmit={handleSubmit}>
      <div className="message-form__intro">
        <h3>{contact.formTitle}</h3>
        <p>{contact.formLead}</p>
      </div>
      <div className="message-form__fields">
        <label>
          <span>{contact.formName}</span>
          <input
            name="name"
            type="text"
            autoComplete="name"
            required
            placeholder={contact.formNamePlaceholder}
          />
        </label>
        <label>
          <span>{contact.formEmail}</span>
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder={contact.formEmailPlaceholder}
          />
        </label>
        <label className="message-form__message">
          <span>{contact.formMessage}</span>
          <textarea name="message" rows={4} required placeholder={contact.formMessagePlaceholder} />
        </label>
        <div className="message-form__submit">
          <button className="btn btn-blue" type="submit">
            {opening ? contact.formOpening : contact.formSubmit}
          </button>
          <p className="message-form__note" aria-live="polite">
            {contact.formNote}
          </p>
        </div>
      </div>
    </form>
  );
}
