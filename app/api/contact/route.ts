import { NextResponse } from "next/server";
import { SITE } from "@/lib/site";

// Server-side validation + delivery via Resend's HTTP API (no extra dependency).
// Required env vars (set in the host's dashboard, never in code):
//   RESEND_API_KEY   — API key from resend.com
//   CONTACT_FROM     — a sender on a verified domain, e.g. "James's Plumbing <requests@yourdomain.com>"
//   CONTACT_TO       — optional, defaults to SITE.email
// If RESEND_API_KEY is missing the route returns 501 and the form falls back to opening the visitor's email app.

const clean = (v: unknown, max: number) => String(v ?? "").replace(/[\r\n]+/g, " ").trim().slice(0, max);
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }
  if (clean(body.website, 100)) return NextResponse.json({ ok: true }); // honeypot: silently drop bots

  const name = clean(body.name, 100);
  const phone = clean(body.phone, 30);
  const email = clean(body.email, 120);
  const service = clean(body.service, 120);
  const area = clean(body.area, 80);
  const date = clean(body.date, 30);
  const message = String(body.message ?? "").trim().slice(0, 2000);

  const errors: Record<string, string> = {};
  if (name.length < 2) errors.name = "Please enter your name.";
  if (phone.replace(/\D/g, "").length < 10) errors.phone = "Please enter a valid phone number.";
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Please enter a valid email address.";
  if (Object.keys(errors).length) return NextResponse.json({ ok: false, errors }, { status: 422 });

  const key = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM;
  if (!key || !from) return NextResponse.json({ ok: false, error: "not_configured" }, { status: 501 });

  const rows: [string, string][] = [["Name", name], ["Phone", phone], ["Email", email], ["Service", service], ["City", area], ["Preferred date", date], ["Message", message]];
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [process.env.CONTACT_TO || SITE.email],
      reply_to: email || undefined,
      subject: `Service request — ${service || "General"} (${name})`,
      html: `<table>${rows.map(([k, v]) => `<tr><td><b>${k}</b></td><td>${esc(v)}</td></tr>`).join("")}</table>`,
      text: rows.map(([k, v]) => `${k}: ${v}`).join("\n"),
    }),
  });
  if (!res.ok) {
    console.error("contact delivery failed", res.status);
    return NextResponse.json({ ok: false, error: "delivery_failed" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
