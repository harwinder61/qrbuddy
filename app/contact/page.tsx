import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Clock3,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Intellisia Technologies to learn how Qrbuddy can help your organization manage workflows, requests, assets, compliance, feedback and operational performance.",
  keywords: [
    "contact Intellisia Technologies",
    "Qrbuddy demo",
    "Qrbuddy contact",
    "Qrbuddy software demo",
    "operational management software",
    "workflow management software",
    "business operations software",
  ],
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Intellisia Technologies | Qrbuddy",
    description:
      "Talk to our team about using Qrbuddy to create a more connected and measurable operating model.",
    type: "website",
  },
};

const benefits = [
  "Understand how Qrbuddy fits your workflows",
  "Identify the right modules for your organization",
  "Explore department and multi-location use cases",
  "Discuss implementation and customization",
];

export default function ContactPage() {
  return (
    <main>
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#f5faff] via-[#f8fbfd] to-white py-14 md:py-[82px]">
        <div className="absolute left-1/2 top-[-180px] h-[450px] w-[800px] -translate-x-1/2 rounded-full bg-[#dcecff]/50 blur-3xl" />

        <div className="relative mx-auto w-[calc(100%-28px)] max-w-[1180px] md:w-[calc(100%-40px)]">
          <div className="mb-8 text-[13px] text-[#738495]">
            <Link
              href="/"
              className="transition hover:text-[#155eef]"
            >
              Home
            </Link>{" "}
            / Contact
          </div>

          <div className="mx-auto max-w-[850px] text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#cfe0ee] bg-white px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.1em] text-[#15519d] shadow-sm">
              <MessageCircle size={14} />
              Let's talk
            </span>

            <h1 className="mt-6 text-[clamp(42px,6vw,68px)] font-extrabold leading-[1.03] tracking-[-0.045em] text-[#0b1b2b]">
              Let's make your operations{" "}
              <span className="text-[#155eef]">work better.</span>
            </h1>

            <p className="mx-auto mt-6 max-w-[720px] text-[16px] leading-[1.8] text-[#607083] md:text-[18px]">
              Tell us what your organization is trying to improve. We'll
              show you how Qrbuddy can connect your workflows, teams,
              accountability and operational performance.
            </p>
          </div>
        </div>
      </section>

      {/* CONTACT AREA */}
      <section className="bg-white py-[68px] md:py-[96px]">
        <div className="mx-auto grid w-[calc(100%-28px)] max-w-[1180px] gap-10 md:w-[calc(100%-40px)] lg:grid-cols-[0.85fr_1.15fr] lg:gap-[70px]">
          {/* LEFT */}
          <div>
            <span className="inline-flex rounded-full border border-[#cfe0ee] bg-[#f5faff] px-3 py-2 text-[11px] font-bold uppercase tracking-[0.08em] text-[#15519d]">
              Start a conversation
            </span>

            <h2 className="mt-5 text-[clamp(32px,4vw,48px)] font-extrabold leading-[1.08] tracking-[-0.035em] text-[#0b1b2b]">
              Tell us what you're looking to improve.
            </h2>

            <p className="mt-5 text-[16px] leading-[1.8] text-[#607083]">
              Whether you're looking to streamline service requests,
              standardize workflows, improve accountability, manage assets
              or bring operational data together, our team can help you
              explore the right approach.
            </p>

            {/* Contact cards */}
            <div className="mt-8 space-y-3">
              <a
                href="mailto:info@https://resources.qrbuddy.in"
                className="group flex items-center gap-4 rounded-2xl border border-[#dce6ee] bg-[#f8fbfd] p-4 transition duration-300 hover:-translate-y-0.5 hover:border-[#c5d8e8] hover:bg-white hover:shadow-[0_10px_30px_rgba(16,45,70,0.06)]"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#eaf3ff] text-[#155eef]">
                  <Mail size={19} />
                </span>

                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.08em] text-[#8493a0]">
                    Email
                  </p>
                  <p className="mt-1 text-sm font-bold text-[#0b1b2b]">
                    info@https://resources.qrbuddy.in
                  </p>
                </div>

                <ArrowRight
                  size={17}
                  className="ml-auto text-[#9aa8b4] transition group-hover:translate-x-1 group-hover:text-[#155eef]"
                />
              </a>

              <a
                href="tel:+917210000700"
                className="group flex items-center gap-4 rounded-2xl border border-[#dce6ee] bg-[#f8fbfd] p-4 transition duration-300 hover:-translate-y-0.5 hover:border-[#c5d8e8] hover:bg-white hover:shadow-[0_10px_30px_rgba(16,45,70,0.06)]"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#eaf8f3] text-[#0c9766]">
                  <Phone size={19} />
                </span>

                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.08em] text-[#8493a0]">
                    Phone
                  </p>
                  <p className="mt-1 text-sm font-bold text-[#0b1b2b]">
                    +91 72100 00700
                  </p>
                </div>

                <ArrowRight
                  size={17}
                  className="ml-auto text-[#9aa8b4] transition group-hover:translate-x-1 group-hover:text-[#0c9766]"
                />
              </a>

              <div className="flex items-center gap-4 rounded-2xl border border-[#dce6ee] bg-[#f8fbfd] p-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#fff6e8] text-[#d88719]">
                  <Clock3 size={19} />
                </span>

                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.08em] text-[#8493a0]">
                    Response
                  </p>
                  <p className="mt-1 text-sm font-bold text-[#0b1b2b]">
                    We'll get back to you as soon as possible.
                  </p>
                </div>
              </div>
            </div>

            {/* Why talk to us */}
            <div className="mt-9 border-t border-[#e4ebf0] pt-7">
              <h3 className="text-sm font-extrabold uppercase tracking-[0.08em] text-[#0b1b2b]">
                What we'll discuss
              </h3>

              <div className="mt-4 space-y-3">
                {benefits.map((benefit) => (
                  <div
                    key={benefit}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle2
                      size={17}
                      className="mt-0.5 shrink-0 text-[#0c9766]"
                    />

                    <span className="text-sm leading-6 text-[#607083]">
                      {benefit}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* FORM */}
          <div className="rounded-[28px] border border-[#dce6ee] bg-white p-6 shadow-[0_18px_55px_rgba(16,45,70,0.08)] md:p-8 lg:p-9">
            <div className="mb-7">
              <h2 className="text-[25px] font-extrabold tracking-[-0.025em] text-[#0b1b2b]">
                Request a walkthrough
              </h2>

              <p className="mt-2 text-sm leading-6 text-[#738495]">
                Share a few details and our team will get in touch.
              </p>
            </div>

            <form className="space-y-5">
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

              <button
                type="submit"
                className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#155eef] px-5 text-sm font-bold text-white shadow-[0_10px_25px_rgba(21,94,239,0.2)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#0f52d6]"
              >
                Request a walkthrough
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
          </div>
        </div>
      </section>

      {/* OPERATING MODEL CTA */}
      <section className="bg-[#f6fafc] py-[68px] md:py-[90px]">
        <div className="mx-auto w-[calc(100%-28px)] max-w-[900px] text-center md:w-[calc(100%-40px)]">
          <span className="inline-flex rounded-full border border-[#cfe0ee] bg-white px-3 py-2 text-[11px] font-bold uppercase tracking-[0.08em] text-[#15519d]">
            One operating model
          </span>

          <h2 className="mt-5 text-[clamp(34px,5vw,54px)] font-extrabold leading-[1.06] tracking-[-0.04em] text-[#0b1b2b]">
            From operational complexity to clarity.
          </h2>

          <p className="mx-auto mt-4 max-w-[680px] text-[16px] leading-[1.8] text-[#607083]">
            Qrbuddy helps organizations capture work, assign ownership,
            execute consistently, verify outcomes and continuously improve.
          </p>

          <Link
            href="/qrbuddy"
            className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#155eef] transition hover:gap-3"
          >
            Explore the Qrbuddy platform
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </main>
  );
}