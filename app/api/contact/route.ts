import { NextResponse } from "next/server";

export const runtime = "nodejs";

const esc = (v: string) =>
  v.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const clean = (v: unknown, max: number) =>
  typeof v === "string" ? v.replace(/[\r\n]+/g, " ").trim().slice(0, max) : "";

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real users never fill this.
  if (clean(body.website, 200)) return NextResponse.json({ ok: true });

  const name = clean(body.name, 120);
  const company = clean(body.company, 160);
  const email = clean(body.email, 160);
  const phone = clean(body.phone, 40);
  const industry = clean(body.industry, 60);
  const message = typeof body.message === "string" ? body.message.trim().slice(0, 4000) : "";

  if (!name || !company || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Please fill in name, organization, a valid email and message." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("contact: RESEND_API_KEY is not set");
    return NextResponse.json({ error: "Form is temporarily unavailable. Please email us directly." }, { status: 503 });
  }

  const to = process.env.CONTACT_TO || "info@intellisiatechnologies.com";
  const from = process.env.CONTACT_FROM || "Qrbuddy Website <noreply@resources.qrbuddy.in>";

  const html = `<p><b>Name:</b> ${esc(name)}</p><p><b>Organization:</b> ${esc(company)}</p><p><b>Email:</b> ${esc(email)}</p><p><b>Phone:</b> ${esc(phone) || "-"}</p><p><b>Industry:</b> ${esc(industry) || "-"}</p><p><b>Message:</b><br>${esc(message).replace(/\n/g, "<br>")}</p>`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to: [to], reply_to: email, subject: `Walkthrough request: ${company}`, html }),
  });

  if (!res.ok) {
    console.error("contact: resend failed", res.status, await res.text().catch(() => ""));
    return NextResponse.json({ error: "Could not send your request. Please email us directly." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
