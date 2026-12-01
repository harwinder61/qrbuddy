import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Workflow,
  BarChart3,
  ShieldCheck,
  QrCode,
  Users,
  Settings2,
  ClipboardCheck,
} from "lucide-react";

import { modules } from "@/lib/data";
import { ModuleCard } from "@/components/ModuleCard";
import { CTA } from "@/components/CTA";

export const metadata: Metadata = {
  title: "Qrbuddy | Operational Management Platform",
  description:
    "Qrbuddy is an operational management platform that connects service requests, workflows, assets, checklists, audits, feedback, compliance and teams in one measurable operating system.",
  keywords: [
    "operational management platform",
    "operations management software",
    "workflow management software",
    "business operations platform",
    "service request management software",
    "asset management software",
    "compliance management software",
    "audit management software",
    "workflow automation platform",
    "Qrbuddy",
    "Intellisia Technologies",
  ],
  alternates: {
    canonical: "/qrbuddy",
  },
  openGraph: {
    title: "Qrbuddy | Operational Management Platform",
    description:
      "Connect requests, workflows, people, assets, compliance and operational performance through one connected operating platform.",
    type: "website",
    url: "/qrbuddy",
  },
  twitter: {
    card: "summary_large_image",
    title: "Qrbuddy | Operational Management Platform",
    description:
      "One connected operating platform for managing work, accountability, evidence and operational performance.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function Qrbuddy() {
  return (
    <>
      {/* =========================================================
          HERO
      ========================================================= */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#f5faff] via-[#f8fbfd] to-white py-14 md:py-[90px]">
        <div className="absolute left-1/2 top-0 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-[#dcecff]/30 blur-3xl" />

        <div className="relative mx-auto w-[calc(100%-28px)] max-w-[1180px] md:w-[calc(100%-40px)]">
         

          <div className="mx-auto max-w-[900px] text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#cfe0ee] bg-white px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.1em] text-[#15519d] shadow-sm">
              <QrCode size={14} />
              Qrbuddy · Operational Management Platform
            </span>

            <h1 className="mt-6 text-[clamp(42px,6vw,70px)] font-extrabold leading-[1.02] tracking-[-0.045em] text-[#0b1b2b]">
              One connected operating platform for{" "}
              <span className="text-[#155eef]">better execution.</span>
            </h1>

            <p className="mx-auto mt-6 max-w-[760px] text-[16px] leading-[1.8] text-[#607083] md:text-[18px]">
              Qrbuddy brings requests, workflows, people, assets,
              checklists, compliance, feedback and operational data together
              so organizations can move from fragmented follow-up to
              structured, measurable execution.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#155eef] px-5 py-3.5 text-sm font-bold text-white shadow-[0_10px_25px_rgba(21,94,239,0.22)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#0f52d6]"
              >
                Request a walkthrough
                <ArrowRight size={16} />
              </Link>

              <Link
                href="#modules"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#d4e0e8] bg-white px-5 py-3.5 text-sm font-bold text-[#0b1b2b] transition duration-300 hover:-translate-y-0.5 hover:border-[#bcd0e0]"
              >
                Explore the platform
              </Link>
            </div>

            {/* Trust factors */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-[12px] font-semibold text-[#738495]">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 size={15} className="text-[#0c9b68]" />
                Workflow-driven
              </span>

              <span className="flex items-center gap-1.5">
                <CheckCircle2 size={15} className="text-[#0c9b68]" />
                Accountable execution
              </span>

              <span className="flex items-center gap-1.5">
                <CheckCircle2 size={15} className="text-[#0c9b68]" />
                Evidence-led
              </span>

              <span className="flex items-center gap-1.5">
                <CheckCircle2 size={15} className="text-[#0c9b68]" />
                Measurable performance
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          THE PROBLEM
      ========================================================= */}
      <section className="py-[72px] md:py-[100px]">
        <div className="mx-auto grid w-[calc(100%-28px)] max-w-[1180px] items-center gap-12 md:w-[calc(100%-40px)] lg:grid-cols-2 lg:gap-[70px]">
          <div>
            <span className="inline-flex items-center rounded-full border border-[#cfe0ee] bg-[#f5faff] px-3 py-2 text-[11px] font-bold uppercase tracking-[0.1em] text-[#15519d]">
              The operational challenge
            </span>

            <h2 className="mt-4 text-[clamp(34px,4vw,54px)] font-extrabold leading-[1.06] tracking-[-0.04em] text-[#0b1b2b]">
              Your teams are working.
              <br />
              Your operations still feel fragmented.
            </h2>

            <p className="mt-5 text-[17px] leading-[1.8] text-[#607083]">
              Work often gets distributed across messages, spreadsheets,
              calls, emails and disconnected systems. That makes ownership
              difficult to see, follow-ups easy to miss and performance
              difficult to measure.
            </p>

            <p className="mt-4 text-[17px] leading-[1.8] text-[#607083]">
              Qrbuddy creates one digital operating layer where work can be
              requested, assigned, executed, verified and improved through
              structured workflows.
            </p>
          </div>

          <div className="rounded-[28px] border border-[#dce6ee] bg-[#f5f9fc] p-5 md:p-7">
            <div className="grid gap-3">
              {[
                [
                  "Connect",
                  "Bring people, processes, assets and operational activities into one connected system.",
                ],
                [
                  "Standardize",
                  "Create repeatable workflows, responsibilities and operating procedures.",
                ],
                [
                  "Measure",
                  "Track TAT, SLA, completion, evidence, exceptions and performance.",
                ],
                [
                  "Improve",
                  "Use operational data to identify recurring issues and improvement opportunities.",
                ],
              ].map(([title, description], index) => (
                <div
                  key={title}
                  className="group rounded-[20px] border border-[#dce6ee] bg-white p-5 shadow-[0_8px_30px_rgba(16,45,70,0.04)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(16,45,70,0.07)]"
                >
                  <div className="flex gap-4">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#eaf3ff] text-[12px] font-extrabold text-[#155eef]">
                      0{index + 1}
                    </span>

                    <div>
                      <h3 className="font-extrabold text-[#0b1b2b]">
                        {title}
                      </h3>

                      <p className="mt-1.5 text-[13px] leading-[1.65] text-[#607083]">
                        {description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          OPERATING MODEL
      ========================================================= */}
      <section className="bg-[#f6fafc] py-[72px] md:py-[100px]">
        <div className="mx-auto w-[calc(100%-28px)] max-w-[1180px] md:w-[calc(100%-40px)]">
          <div className="mx-auto mb-12 max-w-[800px] text-center">
            <span className="inline-flex items-center rounded-full border border-[#cfe0ee] bg-[#f5faff] px-3 py-2 text-[11px] font-bold uppercase tracking-[0.1em] text-[#15519d]">
              One operating model
            </span>

            <h2 className="mt-4 text-[clamp(34px,4vw,54px)] font-extrabold leading-[1.06] tracking-[-0.04em] text-[#0b1b2b]">
              From request to improvement.
            </h2>

            <p className="mx-auto mt-4 max-w-[680px] text-[16px] leading-[1.75] text-[#607083]">
              Every workflow follows the same operational discipline, giving
              teams a consistent way to get work done and giving management
              visibility into how work is performing.
            </p>
          </div>

          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-5">
            {[
              ["Request", "Capture the need, task or exception."],
              ["Assign", "Route work to the right owner."],
              ["Execute", "Guide teams through defined workflows."],
              ["Verify", "Capture evidence and validation."],
              ["Improve", "Identify trends and recurring gaps."],
            ].map(([title, description], index) => (
              <div
                key={title}
                className="relative rounded-[20px] border border-[#dce6ee] bg-white p-6 shadow-[0_8px_30px_rgba(16,45,70,0.04)]"
              >
                <span className="text-[11px] font-extrabold tracking-[0.08em] text-[#155eef]">
                  0{index + 1}
                </span>

                <h3 className="mt-3 text-[20px] font-extrabold tracking-[-0.02em] text-[#0b1b2b]">
                  {title}
                </h3>

                <p className="mt-2 text-[13px] leading-[1.7] text-[#607083]">
                  {description}
                </p>

                {index < 4 && (
                  <ArrowRight
                    size={16}
                    className="absolute -right-2.5 top-1/2 hidden -translate-y-1/2 text-[#155eef] lg:block"
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          MODULES
      ========================================================= */}
      <section
        id="modules"
        className="py-[72px] md:py-[100px]"
      >
        <div className="mx-auto w-[calc(100%-28px)] max-w-[1180px] md:w-[calc(100%-40px)]">
          <div className="mb-12 max-w-[800px]">
            <span className="inline-flex items-center rounded-full border border-[#cfe0ee] bg-[#f5faff] px-3 py-2 text-[11px] font-bold uppercase tracking-[0.1em] text-[#15519d]">
              Platform capabilities
            </span>

            <h2 className="mt-4 text-[clamp(34px,4vw,54px)] font-extrabold leading-[1.06] tracking-[-0.04em] text-[#0b1b2b]">
              Nine capabilities.
              <br />
              <span className="text-[#155eef]">
                One connected foundation.
              </span>
            </h2>

            <p className="mt-4 max-w-[720px] text-[16px] leading-[1.75] text-[#607083]">
              Qrbuddy brings critical operational functions together so
              organizations can manage work, accountability, evidence and
              performance without creating disconnected point solutions.
            </p>
          </div>

          <div className="grid gap-[18px] md:grid-cols-2 xl:grid-cols-3">
            {modules.map((module) => (
              <ModuleCard key={module.slug} module={module} />
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          MANAGEMENT VISIBILITY
      ========================================================= */}
      <section className="bg-[#f6fafc] py-[72px] md:py-[100px]">
        <div className="mx-auto grid w-[calc(100%-28px)] max-w-[1180px] items-center gap-12 md:w-[calc(100%-40px)] lg:grid-cols-2 lg:gap-[70px]">
          <div>
            <span className="inline-flex items-center rounded-full border border-[#cfe0ee] bg-white px-3 py-2 text-[11px] font-bold uppercase tracking-[0.1em] text-[#15519d]">
              Management visibility
            </span>

            <h2 className="mt-4 text-[clamp(34px,4vw,54px)] font-extrabold leading-[1.06] tracking-[-0.04em] text-[#0b1b2b]">
              See the operation.
              <br />
              <span className="text-[#155eef]">
                Understand the performance.
              </span>
            </h2>

            <p className="mt-5 text-[17px] leading-[1.8] text-[#607083]">
              Give managers and leadership a clearer view of what is
              happening across teams, services, assets, quality, compliance
              and operational workflows.
            </p>

            <Link
              href="/contact"
              className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#155eef]"
            >
              See how Qrbuddy works
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="rounded-[28px] border border-[#dce6ee] bg-white p-5 shadow-[0_12px_40px_rgba(16,45,70,0.06)] md:p-7">
            <div className="grid grid-cols-2 gap-3">
              {[
                ["Service", Workflow],
                ["People", Users],
                ["Assets", QrCode],
                ["Quality", ClipboardCheck],
                ["Risk", ShieldCheck],
                ["Operations", BarChart3],
              ].map(([title, Icon]) => {
                const IconComponent = Icon as React.ElementType;

                return (
                  <div
                    key={title as string}
                    className="rounded-[18px] border border-[#e2eaf0] bg-[#f9fbfd] p-5 transition duration-300 hover:border-[#c8dbef] hover:bg-white"
                  >
                    <IconComponent
                      size={19}
                      strokeWidth={1.8}
                      className="text-[#155eef]"
                    />

                    <h3 className="mt-3 text-[14px] font-extrabold text-[#0b1b2b]">
                      {title as string}
                    </h3>

                    <p className="mt-1 text-[11px] text-[#738495]">
                      Operational visibility
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          FINAL CTA
      ========================================================= */}
      <CTA
        title="Build a more connected way to operate."
        text="See how Qrbuddy can bring your teams, workflows, assets, compliance and operational performance together."
      />
    </>
  );
}