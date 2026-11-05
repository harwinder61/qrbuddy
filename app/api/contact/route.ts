import { NextResponse } from "next/server";

export const runtime = "nodejs";

const LIMITS = { name: 120, company: 160, email: 200, phone: 40, industry: 80, message: 4000 };

const esc = (v: string) =>
  v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// Small in-memory limiter: 5 submissions / 10 min per IP (per server instance).
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60 * 1000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (limited(ip)) {
    return NextResponse.json({ error: "Too many requests. Please try again later." }, { status: 429 });
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: bots fill the hidden field. Pretend success.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const clean = (k: keyof typeof LIMITS) =>
    (typeof body[k] === "string" ? (body[k] as string) : "").trim().slice(0, LIMITS[k]);
  const f = {
    name: clean("name"),
    company: clean("company"),
    email: clean("email"),
    phone: clean("phone"),
    industry: clean("industry"),
    message: clean("message"),
  };

  if (!f.name || !f.email) {
    return NextResponse.json({ error: "Please enter your name and email." }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !to || !from) {
    console.error("Contact form: RESEND_API_KEY / CONTACT_TO_EMAIL / CONTACT_FROM_EMAIL not set");
    return NextResponse.json(
      { error: "We could not send your message right now. Please email or call us." },
      { status: 503 },
    );
  }

  const rows = [
    ["Name", f.name],
    ["Company", f.company],
    ["Email", f.email],
    ["Phone", f.phone],
    ["Industry", f.industry],
    ["Message", f.message],
  ];
  const html =
    "<h2>New QRBuddy website enquiry</h2>" +
    rows.map(([k, v]) => `<p><strong>${k}:</strong><br>${esc(v || "-").replace(/\n/g, "<br>")}</p>`).join("");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: f.email,
      subject: `QRBuddy enquiry from ${f.name}${f.company ? ` (${f.company})` : ""}`.replace(/[\r\n]/g, " "),
      html,
    }),
  });

  if (!res.ok) {
    console.error("Contact form: Resend error", res.status, await res.text().catch(() => ""));
    return NextResponse.json(
      { error: "We could not send your message right now. Please email or call us." },
      { status: 502 },
    );
  }
  return NextResponse.json({ ok: true });
}
