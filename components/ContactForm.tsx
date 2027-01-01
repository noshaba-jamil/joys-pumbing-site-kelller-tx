"use client";

import { useState } from "react";
import { SITE } from "@/lib/site";
import { trackEvent } from "@/lib/analytics";

type Status = "idle" | "sending" | "sent" | "mailto" | "error";

// Posts to /api/contact (server-side validation + email delivery). If the server has no email provider
// configured yet (501), it falls back to opening the visitor's email app so no request is lost.
export default function ContactForm({ services, areas, compact = false }: { services: string[]; areas: string[]; compact?: boolean }) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const d = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    const local: Record<string, string> = {};
    if (!d.name || d.name.trim().length < 2) local.name = "Please enter your name.";
    if (d.phone.replace(/\D/g, "").length < 10) local.phone = "Please enter a valid phone number.";
    if (d.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) local.email = "Please enter a valid email address.";
    setErrors(local);
    if (Object.keys(local).length) return;

    setStatus("sending");
    try {
      const res = await fetch("/api/contact/", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(d) });
      if (res.ok) {
        // The hidden "website" field is only filled by bots, so those are not counted as leads.
        if (!d.website) trackEvent("generate_lead", { method: "contact_form" });
        return setStatus("sent");
      }
      if (res.status === 422) {
        const j = await res.json();
        setErrors(j.errors ?? {});
        return setStatus("idle");
      }
      if (res.status === 501) {
        const body = Object.entries({ Name: d.name, Phone: d.phone, Email: d.email, Service: d.service, City: d.area, "Preferred date": d.date, Message: d.message })
          .map(([k, v]) => `${k}: ${v ?? ""}`)
          .join("\n");
        window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent("Service request — " + d.service)}&body=${encodeURIComponent(body)}`;
        trackEvent("contact_email_opened", { method: "contact_form" });
        return setStatus("mailto");
      }
      setStatus("error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent" || status === "mailto") {
    return (
      <div role="status" className="rounded-lg border border-green-300 bg-green-50 px-4 py-4 text-green-900">
        {status === "sent" ? "Thanks — your request was sent. We'll follow up as soon as we can." : `Your email app should now be open with your request ready to send to ${SITE.email}.`} If you need help sooner, call{" "}
        <a href={`tel:${SITE.phoneTel}`} className="font-bold underline">{SITE.phoneDisplay}</a>.
      </div>
    );
  }

  const input = "w-full min-h-[48px] rounded-lg border border-[#D1D5DB] bg-white px-3 py-2 focus:border-fresh focus:outline-none";
  const label = "mb-1 block text-sm font-semibold text-ink";
  const err = (k: string) => errors[k] && <p id={`${k}-err`} className="mt-1 text-sm text-red-700">{errors[k]}</p>;
  const aria = (k: string) => (errors[k] ? { "aria-invalid": true, "aria-describedby": `${k}-err` } : {});

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className={compact ? "grid gap-4 sm:grid-cols-2" : "space-y-4"}>
        <div>
          <label className={label} htmlFor="name">Full Name <span aria-hidden="true" className="text-accent">*</span></label>
          <input id="name" name="name" required autoComplete="name" className={input} {...aria("name")} />
          {err("name")}
        </div>
        <div>
          <label className={label} htmlFor="phone">Phone Number <span aria-hidden="true" className="text-accent">*</span></label>
          <input id="phone" name="phone" type="tel" required autoComplete="tel" className={input} {...aria("phone")} />
          {err("phone")}
        </div>
      </div>
      {!compact && (
        <div>
          <label className={label} htmlFor="email">Email Address</label>
          <input id="email" name="email" type="email" autoComplete="email" className={input} {...aria("email")} />
          {err("email")}
        </div>
      )}
      <div className={compact ? "grid gap-4 sm:grid-cols-2" : "space-y-4"}>
        <div>
          <label className={label} htmlFor="service">Service Required</label>
          <select id="service" name="service" className={input}>{services.map((s) => <option key={s}>{s}</option>)}</select>
        </div>
        <div>
          <label className={label} htmlFor="area">City</label>
          <select id="area" name="area" className={input}>{areas.map((a) => <option key={a}>{a}</option>)}</select>
        </div>
      </div>
      {!compact && (
        <div>
          <label className={label} htmlFor="date">Preferred Date</label>
          <input id="date" name="date" type="date" className={input} />
        </div>
      )}
      <div>
        <label className={label} htmlFor="message">{compact ? "What's going on?" : "Message"}</label>
        <textarea id="message" name="message" rows={compact ? 3 : 4} className={input} />
      </div>
      {/* honeypot — hidden from people, bots fill it in */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      {status === "error" && (
        <p role="alert" className="rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800">
          Sorry, something went wrong sending your request. Please call <a href={`tel:${SITE.phoneTel}`} className="font-bold underline">{SITE.phoneDisplay}</a>.
        </p>
      )}
      <p className="text-xs text-muted">By submitting you agree to be contacted about your request. See our <a href="/privacy-policy/" className="underline">privacy policy</a>.</p>
      <button type="submit" disabled={status === "sending"} className="w-full rounded-lg bg-accent px-7 py-3 font-semibold text-black transition hover:brightness-95 disabled:opacity-60 sm:w-auto">
        {status === "sending" ? "Sending…" : "Submit Request"}
      </button>
    </form>
  );
}
