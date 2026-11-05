"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formEl = e.currentTarget;
    setStatus("sending");
    setErrorMsg("");
    try {
      const data = Object.fromEntries(new FormData(formEl).entries());
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "Something went wrong. Please try again or call us.");
      formEl.reset();
      setStatus("success");
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setStatus("error");
    }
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

              {status === "success" && (
                <p role="status" className="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm font-semibold text-green-800">
                  Thank you. We have received your details and will get in touch shortly.
                </p>
              )}
              {status === "error" && (
                <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-800">
                  {errorMsg}
                </p>
              )}

              <button
                disabled={status === "sending"}
                type="submit"
                className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#155eef] px-5 text-sm font-bold text-white shadow-[0_10px_25px_rgba(21,94,239,0.2)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#0f52d6]"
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
