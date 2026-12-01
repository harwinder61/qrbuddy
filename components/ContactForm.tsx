"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formEl = e.currentTarget;
    setStatus("sending");
    setError("");
    try {
      const data = Object.fromEntries(new FormData(formEl).entries());
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const j = await res.json().catch(() => ({}));
        throw new Error(j.error || "Something went wrong. Please email us directly.");
      }
      formEl.reset();
      setStatus("sent");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="flex flex-col items-center gap-3 py-10 text-center">
        <CheckCircle2 size={40} className="text-[#0c9766]" />
        <h3 className="text-xl font-extrabold text-[#0b1b2b]">Thanks, we have your request.</h3>
        <p className="text-sm text-[#607083]">Our team will get back to you shortly.</p>
      </div>
    );
  }

  return (
<form className="space-y-5" onSubmit={onSubmit}>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-xs font-bold text-[#34495a]"
                  >
                    Full name
                  </label>

                  <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Your name"
                    required
                    className="h-12 w-full rounded-xl border border-[#d7e2e9] bg-[#fbfdfe] px-4 text-sm text-[#0b1b2b] outline-none transition placeholder:text-[#a0adb8] focus:border-[#155eef] focus:bg-white focus:ring-4 focus:ring-[#155eef]/10"
                  />
                </div>

                <div>
                  <label
                    htmlFor="company"
                    className="mb-2 block text-xs font-bold text-[#34495a]"
                  >
                    Organization
                  </label>

                  <input
                    id="company"
                    name="company"
                    type="text"
                    placeholder="Organization name"
                    required
                    className="h-12 w-full rounded-xl border border-[#d7e2e9] bg-[#fbfdfe] px-4 text-sm text-[#0b1b2b] outline-none transition placeholder:text-[#a0adb8] focus:border-[#155eef] focus:bg-white focus:ring-4 focus:ring-[#155eef]/10"
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-xs font-bold text-[#34495a]"
                  >
                    Work email
                  </label>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="you@company.com"
                    required
                    className="h-12 w-full rounded-xl border border-[#d7e2e9] bg-[#fbfdfe] px-4 text-sm text-[#0b1b2b] outline-none transition placeholder:text-[#a0adb8] focus:border-[#155eef] focus:bg-white focus:ring-4 focus:ring-[#155eef]/10"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="mb-2 block text-xs font-bold text-[#34495a]"
                  >
                    Phone
                  </label>

                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="+91"
                    className="h-12 w-full rounded-xl border border-[#d7e2e9] bg-[#fbfdfe] px-4 text-sm text-[#0b1b2b] outline-none transition placeholder:text-[#a0adb8] focus:border-[#155eef] focus:bg-white focus:ring-4 focus:ring-[#155eef]/10"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="industry"
                  className="mb-2 block text-xs font-bold text-[#34495a]"
                >
                  Industry
                </label>

                <select
                  id="industry"
                  name="industry"
                  className="h-12 w-full rounded-xl border border-[#d7e2e9] bg-[#fbfdfe] px-4 text-sm text-[#0b1b2b] outline-none transition focus:border-[#155eef] focus:bg-white focus:ring-4 focus:ring-[#155eef]/10"
                  defaultValue=""
                >
                  <option value="" disabled>
                    Select your industry
                  </option>
                  <option value="healthcare">Healthcare</option>
                  <option value="hospitality">Hospitality</option>
                  <option value="manufacturing">Manufacturing</option>
                  <option value="education">Education</option>
                  <option value="retail-services">
                    Retail & Services
                  </option>
                  <option value="corporate-enterprise">
                    Corporate & Enterprise
                  </option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-xs font-bold text-[#34495a]"
                >
                  How can we help?
                </label>

                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="Tell us about your operational challenges or what you'd like to improve..."
                  required
                  className="w-full resize-none rounded-xl border border-[#d7e2e9] bg-[#fbfdfe] px-4 py-3.5 text-sm leading-6 text-[#0b1b2b] outline-none transition placeholder:text-[#a0adb8] focus:border-[#155eef] focus:bg-white focus:ring-4 focus:ring-[#155eef]/10"
                />
              </div>

              <div className="hidden" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
              </div>

              {status === "error" && (
                <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={status === "sending"}
                className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#155eef] px-5 text-sm font-bold text-white shadow-[0_10px_25px_rgba(21,94,239,0.2)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#0f52d6] disabled:opacity-60"
              >
                {status === "sending" ? "Sending..." : "Request a walkthrough"}
                <ArrowRight size={16} />
              </button>

              <p className="text-center text-[11px] leading-5 text-[#8a98a5]">
                By submitting this form, you agree to our{" "}
                <Link
                  href="/privacy-policy"
                  className="font-semibold text-[#155eef] hover:underline"
                >
                  Privacy Policy
                </Link>
                .
              </p>
            </form>
  );
}
