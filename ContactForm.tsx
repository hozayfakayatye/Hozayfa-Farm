"use client";

import { FormEvent, useId, useState } from "react";
import { PROFILE } from "@/lib/content";

type Status = { kind: "idle" | "ok" | "error" | "mailto"; msg: string };

export function ContactForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle", msg: "" });
  const [busy, setBusy] = useState(false);
  const uid = useId();
  const [errors, setErrors] = useState<Record<string, boolean>>({});

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();
    if (data.get("company")) return; // honeypot

    const errs = {
      name: !name,
      email: !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email),
      message: message.length < 3,
    };
    setErrors(errs);
    if (errs.name || errs.email || errs.message) {
      setStatus({ kind: "error", msg: "Please fill in every field correctly." });
      return;
    }

    const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT;
    setBusy(true);
    try {
      if (endpoint) {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ name, email, message }),
        });
        if (!res.ok) throw new Error("bad response");
        setStatus({ kind: "ok", msg: "Thank you! Your message was sent — I'll reply soon." });
        form.reset();
      } else {
        const body = `${message}\n\n— ${name} (${email})`;
        window.location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent("Portfolio message from " + name)}&body=${encodeURIComponent(body)}`;
        setStatus({ kind: "mailto", msg: "Opening your email app to send the message…" });
      }
    } catch {
      setStatus({ kind: "error", msg: `Something went wrong. Please email me directly at ${PROFILE.email}.` });
    } finally {
      setBusy(false);
    }
  }

  const field =
    "w-full rounded-xl border bg-ink2/80 px-4 py-3 text-cream placeholder:text-cream/40 outline-none transition focus:border-gold";

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-4" aria-label="Contact form">
      <div>
        <label htmlFor={`${uid}-name`} className="mb-1 block text-sm text-cream/70">
          Your name
        </label>
        <input id={`${uid}-name`} name="name" autoComplete="name" className={`${field} ${errors.name ? "border-red-400" : "border-cream/15"}`} aria-invalid={!!errors.name} />
      </div>
      <div>
        <label htmlFor={`${uid}-email`} className="mb-1 block text-sm text-cream/70">
          Your email
        </label>
        <input id={`${uid}-email`} name="email" type="email" autoComplete="email" className={`${field} ${errors.email ? "border-red-400" : "border-cream/15"}`} aria-invalid={!!errors.email} />
      </div>
      <div>
        <label htmlFor={`${uid}-message`} className="mb-1 block text-sm text-cream/70">
          Tell me about your project
        </label>
        <textarea id={`${uid}-message`} name="message" rows={4} className={`${field} resize-y ${errors.message ? "border-red-400" : "border-cream/15"}`} aria-invalid={!!errors.message} />
      </div>
      <input name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 opacity-0" />
      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" disabled={busy} className="btn-gold rounded-full px-7 py-3 disabled:opacity-60">
          {busy ? "Sending…" : "Send message"}
        </button>
        <p role="status" aria-live="polite" className={`text-sm ${status.kind === "error" ? "text-red-300" : "text-leaf"}`}>
          {status.msg}
        </p>
      </div>
    </form>
  );
}
