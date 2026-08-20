import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Clock3,
  Mail,
  MessageSquare,
  Phone,
  ShieldCheck,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us | Intellisia Technologies",
  description:
    "Contact Intellisia Technologies to explore Qrbuddy, hospital operational excellence, workflows, compliance, asset management and service operations.",
  keywords: [
    "contact Intellisia Technologies",
    "Qrbuddy demo",
    "Qrbuddy walkthrough",
    "hospital operations software demo",
    "hospital workflow software",
    "hospital operational excellence",
  ],
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Intellisia Technologies | Request a Qrbuddy Walkthrough",
    description:
      "Talk to Intellisia Technologies about improving hospital operational excellence with Qrbuddy.",
    type: "website",
  },
};

const reasons = [
  {
    icon: Building2,
    title: "Hospital operations",
    description:
      "Discuss how Qrbuddy can support your hospital's operational workflows.",
  },
  {
    icon: MessageSquare,
    title: "Product walkthrough",
    description:
      "See how the Qrbuddy platform connects requests, SOPs, assets, audits and compliance.",
  },
  {
    icon: ShieldCheck,
    title: "Operational challenges",
    description:
      "Talk through your current processes, gaps and areas where greater visibility is needed.",
  },
];

export default function ContactPage() {
  return (
    <main className="bg-white">

      {/* ================================================================ */}
      {/* HERO */}
      {/* ================================================================ */}

      <section className="relative overflow-hidden border-b border-slate-100 bg-[#f6f9fc]">

        <div className="absolute -left-32 top-0 h-80 w-80 rounded-full bg-blue-100/50 blur-3xl" />

        <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-cyan-100/40 blur-3xl" />

        <div className="relative mx-auto max-w-[1200px] px-5 pb-16 pt-16 sm:px-8 lg:px-10 lg:pb-20 lg:pt-20">

          <div className="mx-auto max-w-3xl text-center">

            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-blue-600 shadow-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
              Contact Intellisia
            </div>

            <h1 className="mt-7 text-4xl font-extrabold leading-[1.05] tracking-[-0.045em] text-[#0b1b2b] sm:text-5xl lg:text-6xl">
              Let's improve your
              <span className="block text-blue-600">
                hospital operations.
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-[#5d6e7f] sm:text-lg">
              Tell us about your hospital, your operational challenges and
              what you want to improve. Our team can walk you through how
              Qrbuddy can fit into your operational environment.
            </p>

          </div>

        </div>

      </section>


      {/* ================================================================ */}
      {/* CONTACT + FORM */}
      {/* ================================================================ */}

      <section className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 lg:px-10 lg:py-24">

        <div className="grid gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:items-start">

          {/* ============================================================ */}
          {/* LEFT CONTENT */}
          {/* ============================================================ */}

          <div>

            <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-blue-600">
              Start a conversation
            </div>

            <h2 className="mt-4 text-3xl font-extrabold leading-[1.08] tracking-[-0.035em] text-[#0b1b2b] sm:text-4xl">
              Tell us what you are trying to solve.
            </h2>

            <p className="mt-5 text-sm leading-7 text-slate-500 sm:text-base">
              Whether you are evaluating hospital operations software,
              improving SOP execution, managing service requests or looking
              for better operational visibility, we'd like to understand your
              requirements.
            </p>


            {/* Contact points */}
            <div className="mt-8 space-y-3">

              <ContactPoint
                icon={MessageSquare}
                title="Request a walkthrough"
                description="See Qrbuddy in the context of hospital operations."
              />

              <ContactPoint
                icon={Building2}
                title="Discuss your requirements"
                description="Share the operational areas you want to improve."
              />

              <ContactPoint
                icon={Clock3}
                title="Plan your next step"
                description="Discuss the right starting point for your organization."
              />

            </div>


            {/* Trust */}
            <div className="mt-8 rounded-2xl border border-blue-100 bg-blue-50/60 p-5">

              <div className="flex gap-3">

                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />

                <div>

                  <p className="text-sm font-bold text-[#0b1b2b]">
                    Your enquiry stays focused on your requirements.
                  </p>

                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    Share only the information needed for the Intellisia team
                    to understand your requirement and respond appropriately.
                  </p>

                </div>

              </div>

            </div>

          </div>


          {/* ============================================================ */}
          {/* FORM */}
          {/* ============================================================ */}

          <div className="rounded-[26px] border border-slate-200 bg-white p-5 shadow-[0_20px_60px_rgba(15,23,42,0.08)] sm:p-8">

            <div className="mb-7">

              <div className="flex items-center justify-between">

                <div>

                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-blue-600">
                    Get in touch
                  </p>

                  <h2 className="mt-2 text-2xl font-extrabold tracking-[-0.025em] text-[#0b1b2b]">
                    Request a Qrbuddy walkthrough
                  </h2>

                </div>

                <div className="hidden h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 sm:flex">
                  <ArrowRight className="h-5 w-5" />
                </div>

              </div>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                Complete the form and tell us a little about your
                requirements.
              </p>

            </div>


            <form className="space-y-5">

              {/* Name + Company */}
              <div className="grid gap-5 sm:grid-cols-2">

                <FormField
                  label="Full name"
                  name="name"
                  type="text"
                  placeholder="Your name"
                  required
                />

                <FormField
                  label="Organization"
                  name="organization"
                  type="text"
                  placeholder="Hospital / organization"
                  required
                />

              </div>


              {/* Email + Phone */}
              <div className="grid gap-5 sm:grid-cols-2">

                <FormField
                  label="Work email"
                  name="email"
                  type="email"
                  placeholder="you@organization.com"
                  required
                />

                <FormField
                  label="Phone"
                  name="phone"
                  type="tel"
                  placeholder="+91"
                />

              </div>


              {/* Role */}
              <div>

                <label
                  htmlFor="role"
                  className="mb-2 block text-xs font-bold text-slate-700"
                >
                  Your role
                </label>

                <select
                  id="role"
                  name="role"
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                  defaultValue=""
                >
                  <option value="" disabled>
                    Select your role
                  </option>
                  <option value="hospital-management">
                    Hospital Management
                  </option>
                  <option value="operations">
                    Operations
                  </option>
                  <option value="administration">
                    Administration
                  </option>
                  <option value="facilities">
                    Facilities / Engineering
                  </option>
                  <option value="quality">
                    Quality / Compliance
                  </option>
                  <option value="it">
                    IT / Digital
                  </option>
                  <option value="other">
                    Other
                  </option>
                </select>

              </div>


              {/* Requirement */}
              <div>

                <label
                  htmlFor="requirement"
                  className="mb-2 block text-xs font-bold text-slate-700"
                >
                  What would you like to discuss?
                </label>

                <select
                  id="requirement"
                  name="requirement"
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                  defaultValue=""
                >
                  <option value="" disabled>
                    Select an area
                  </option>
                  <option value="qrbuddy-demo">
                    Qrbuddy walkthrough
                  </option>
                  <option value="hospital-operations">
                    Hospital operations
                  </option>
                  <option value="helpdesk">
                    Service / Helpdesk
                  </option>
                  <option value="sop">
                    SOP / Checklist management
                  </option>
                  <option value="assets">
                    Asset management
                  </option>
                  <option value="audits">
                    Audits / Quality
                  </option>
                  <option value="compliance">
                    Compliance
                  </option>
                  <option value="feedback">
                    Feedback / Service experience
                  </option>
                  <option value="other">
                    Other
                  </option>
                </select>

              </div>


              {/* Message */}
              <div>

                <label
                  htmlFor="message"
                  className="mb-2 block text-xs font-bold text-slate-700"
                >
                  Tell us about your requirement
                </label>

                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="Briefly describe your current process, challenge or what you would like to improve..."
                  className="w-full resize-none rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm leading-6 text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                />

              </div>


              {/* Consent */}
              <label className="flex cursor-pointer items-start gap-3">

                <input
                  type="checkbox"
                  name="consent"
                  className="mt-1 h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                  required
                />

                <span className="text-xs leading-5 text-slate-500">
                  I agree to be contacted regarding my enquiry and understand
                  that the information submitted will be used to respond to
                  my request.
                </span>

              </label>


              {/* Submit */}
              <button
                type="submit"
                className="group flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-4 text-sm font-bold text-white shadow-[0_10px_25px_rgba(37,99,235,0.18)] transition hover:bg-blue-700"
              >
                Request a walkthrough

                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>


              <p className="text-center text-[10px] leading-5 text-slate-400">
                Typically used for product enquiries, demonstrations and
                operational discussions.
              </p>

            </form>

          </div>

        </div>

      </section>


      {/* ================================================================ */}
      {/* WHY CONTACT */}
      {/* ================================================================ */}

      <section className="border-y border-slate-100 bg-[#f6f9fc]">

        <div className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 lg:px-10 lg:py-24">

          <div className="mx-auto max-w-3xl text-center">

            <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-blue-600">
              What can we discuss?
            </div>

            <h2 className="mt-4 text-3xl font-extrabold tracking-[-0.035em] text-[#0b1b2b] sm:text-4xl">
              Start with the operational challenge.
            </h2>

            <p className="mt-5 text-base leading-7 text-slate-600">
              You don't need to know which module you need before contacting
              us. Start by describing the problem you are trying to solve.
            </p>

          </div>


          <div className="mt-12 grid gap-5 md:grid-cols-3">

            {reasons.map((reason) => {
              const Icon = reason.icon;

              return (
                <div
                  key={reason.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_8px_30px_rgba(15,23,42,0.04)]"
                >

                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <Icon className="h-5 w-5" />
                  </div>

                  <h3 className="mt-6 text-lg font-bold text-[#0b1b2b]">
                    {reason.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    {reason.description}
                  </p>

                </div>
              );
            })}

          </div>

        </div>

      </section>


      {/* ================================================================ */}
      {/* PLATFORM LINKS */}
      {/* ================================================================ */}

      <section className="mx-auto max-w-[1000px] px-5 py-16 text-center sm:px-8">

        <p className="text-sm text-slate-500">
          Not ready to contact us yet? Explore the platform first.
        </p>

        <div className="mt-5 flex flex-wrap justify-center gap-x-7 gap-y-3 text-sm font-bold">

          <Link
            href="/qrbuddy"
            className="text-blue-600 transition hover:text-blue-700"
          >
            Explore Qrbuddy
          </Link>

          <Link
            href="/hospital-operations"
            className="text-blue-600 transition hover:text-blue-700"
          >
            Hospital Operations
          </Link>

          <Link
            href="/modules"
            className="text-blue-600 transition hover:text-blue-700"
          >
            Explore Modules
          </Link>

          <Link
            href="/faq"
            className="text-blue-600 transition hover:text-blue-700"
          >
            FAQ
          </Link>

        </div>

      </section>

    </main>
  );
}


/* ====================================================================== */
/* FORM FIELD                                                              */
/* ====================================================================== */

function FormField({
  label,
  name,
  type,
  placeholder,
  required = false,
}: {
  label: string;
  name: string;
  type: string;
  placeholder: string;
  required?: boolean;
}) {
  return (
    <div>

      <label
        htmlFor={name}
        className="mb-2 block text-xs font-bold text-slate-700"
      >
        {label}

        {required && (
          <span className="ml-1 text-blue-600">
            *
          </span>
        )}
      </label>

      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
      />

    </div>
  );
}


/* ====================================================================== */
/* CONTACT POINT                                                           */
/* ====================================================================== */

function ContactPoint({
  icon: Icon,
  title,
  description,
}: {
  icon: typeof Mail;
  title: string;
  description: string;
}) {
  return (
    <div className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-4">

      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
        <Icon className="h-4.5 w-4.5" />
      </div>

      <div>

        <p className="text-sm font-bold text-[#0b1b2b]">
          {title}
        </p>

        <p className="mt-1 text-xs leading-5 text-slate-500">
          {description}
        </p>

      </div>

    </div>
  );
}