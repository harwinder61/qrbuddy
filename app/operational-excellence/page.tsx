import { SITE_URL } from "@/lib/site";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  BarChart3,
  Workflow,
  ShieldCheck,
  Users,
  Zap,
} from "lucide-react";
import { CTA } from "@/components/CTA";

export const metadata: Metadata = {
  title: "Operational Excellence Software | Qrbuddy",
  description:
    "Qrbuddy helps organizations build operational excellence with connected workflows, SOPs, service requests, assets, audits, compliance, feedback and measurable performance.",
  keywords: [
    "operational excellence software",
    "operational excellence platform",
    "operations management software",
    "workflow management software",
    "business process management software",
    "SOP management software",
    "service request management software",
    "operations automation software",
    "digital operations platform",
    "Qrbuddy",
  ],
  alternates: {
    canonical: "/operational-excellence",
  },
  openGraph: {
    title: "Operational Excellence Software | Qrbuddy",
    description:
      "Turn operational complexity into structured, accountable and measurable execution with Qrbuddy.",
    url: `${SITE_URL}/operational-excellence`,
    type: "website",
  },
};

const pillars = [
  {
    icon: Workflow,
    number: "01",
    title: "Standardize",
    description:
      "Create consistent ways of working with structured workflows, SOPs, checklists and operational processes.",
  },
  {
    icon: Users,
    number: "02",
    title: "Assign",
    description:
      "Make ownership visible by routing every task, request and exception to the right person or team.",
  },
  {
    icon: Zap,
    number: "03",
    title: "Execute",
    description:
      "Move work forward through time-bound workflows with SLA, TAT, escalation and status visibility.",
  },
  {
    icon: ShieldCheck,
    number: "04",
    title: "Verify",
    description:
      "Capture evidence, checks, approvals and completion records so execution can be verified.",
  },
  {
    icon: BarChart3,
    number: "05",
    title: "Improve",
    description:
      "Use operational data to identify recurring problems, bottlenecks, gaps and opportunities for improvement.",
  },
];

const capabilities = [
  {
    title: "Workflow Management",
    description:
      "Structure recurring and ad-hoc work into clear, trackable workflows with defined ownership.",
  },
  {
    title: "SOP & Checklist Management",
    description:
      "Turn documented processes into executable digital workflows that teams can follow and verify.",
  },
  {
    title: "Service Requests",
    description:
      "Capture requests, complaints, tasks and exceptions and route them to the appropriate owner.",
  },
  {
    title: "Asset Management",
    description:
      "Maintain visibility across assets, maintenance, inspections, ownership and lifecycle activities.",
  },
  {
    title: "Audit & Compliance",
    description:
      "Manage audits, findings, corrective actions, evidence, renewals and compliance activities.",
  },
  {
    title: "Feedback & Experience",
    description:
      "Capture feedback, identify service issues and turn experience signals into improvement actions.",
  },
];

const outcomes = [
  "Clear ownership across teams",
  "Standardized execution",
  "Faster response and resolution",
  "Reduced dependency on manual follow-ups",
  "Better audit and compliance visibility",
  "Evidence-backed operational decisions",
];

export default function OperationalExcellencePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#f5faff] via-white to-white py-16 md:py-24">
        <div className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-[#eaf4ff] opacity-60 blur-3xl" />

        <div className="relative mx-auto w-[calc(100%-28px)] max-w-[1180px] md:w-[calc(100%-40px)]">
          <div className="mx-auto max-w-[900px] text-center">
            <div className="mb-6 flex flex-wrap items-center justify-center gap-2 text-[13px] text-[#738495]">
              <Link
                href="/"
                className="transition hover:text-[#155eef]"
              >
                Home
              </Link>
              <span>/</span>
              <span className="text-[#0b1b2b]">
                Operational Excellence
              </span>
            </div>

            <span className="inline-flex items-center gap-2 rounded-full border border-[#cfe0ee] bg-[#f5faff] px-4 py-2 text-[11px] font-bold uppercase tracking-[0.1em] text-[#15519d]">
              <CheckCircle2 size={14} />
              Operational Excellence
            </span>

            <h1 className="mt-6 text-[clamp(42px,6vw,72px)] font-extrabold leading-[1.02] tracking-[-0.045em] text-[#0b1b2b]">
              Turn operational complexity into{" "}
              <span className="text-[#155eef]">
                measurable execution.
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-[760px] text-[17px] leading-[1.75] text-[#607083] md:text-[19px]">
              Qrbuddy gives organizations one connected operating layer for
              managing work, workflows, people, assets, SOPs, audits,
              compliance and service performance.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#155eef] px-6 py-3.5 text-sm font-bold text-white shadow-[0_10px_28px_rgba(21,94,239,0.22)] transition hover:-translate-y-0.5 hover:bg-[#0f50d0]"
              >
                Request a Walkthrough
                <ArrowRight size={17} />
              </Link>

              <Link
                href="/qrbuddy"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#d4e0e8] bg-white px-6 py-3.5 text-sm font-bold text-[#0b1b2b] transition hover:-translate-y-0.5 hover:border-[#b9ccdc]"
              >
                Explore Qrbuddy
              </Link>
            </div>
          </div>

          {/* Hero operating model */}
          
        </div>
      </section>

      {/* PROBLEM */}
      <section className="bg-white py-[30px] md:py-[40px]">
        <div className="mx-auto grid w-[calc(100%-28px)] max-w-[1180px] items-center gap-12 md:w-[calc(100%-40px)] lg:grid-cols-2">
          <div>
            <span className="inline-flex rounded-full border border-[#cfe0ee] bg-[#f5faff] px-3 py-2 text-[11px] font-bold uppercase tracking-[0.08em] text-[#15519d]">
              The operational challenge
            </span>

            <h2 className="mt-4 text-[clamp(34px,4vw,52px)] font-extrabold leading-[1.06] tracking-[-0.04em] text-[#0b1b2b]">
              Your teams are busy.
              <br />
              Your operations should still be visible.
            </h2>

            <p className="mt-5 text-[16px] leading-[1.75] text-[#607083]">
              Organizations often manage requests, recurring tasks, SOPs,
              maintenance, audits, compliance and feedback through a mixture
              of spreadsheets, messages, emails and disconnected systems.
            </p>

            <p className="mt-4 text-[16px] leading-[1.75] text-[#607083]">
              The result is fragmented ownership, manual follow-ups, delayed
              actions and limited visibility into what is actually happening.
            </p>
          </div>

          <div className="rounded-[28px] border border-[#dce6ee] bg-[#f6fafc] p-6 md:p-8">
            <div className="grid gap-3">
              {[
                "Work gets lost between departments",
                "Managers spend time chasing updates",
                "SOPs exist but are not consistently executed",
                "Operational evidence is scattered",
                "Recurring issues are difficult to identify",
                "Performance is hard to measure",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-xl border border-[#e2eaf0] bg-white p-4"
                >
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#fff1f1] text-[#e05252]">
                    <span className="text-sm font-bold">×</span>
                  </span>

                  <span className="text-sm font-semibold text-[#34485c]">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SOLUTION */}
      <section className="bg-[#f6fafc] py-[72px] md:py-[96px]">
        <div className="mx-auto w-[calc(100%-28px)] max-w-[1180px] md:w-[calc(100%-40px)]">
          <div className="mx-auto mb-12 max-w-[760px] text-center">
            <span className="inline-flex rounded-full border border-[#cfe0ee] bg-[#f5faff] px-3 py-2 text-[11px] font-bold uppercase tracking-[0.08em] text-[#15519d]">
              One connected platform
            </span>

            <h2 className="mt-4 text-[clamp(34px,4vw,52px)] font-extrabold leading-[1.06] tracking-[-0.04em] text-[#0b1b2b]">
              Everything your operations need to execute better.
            </h2>

            <p className="mt-4 text-[16px] leading-[1.7] text-[#607083]">
              Qrbuddy brings multiple operational capabilities together on
              one common foundation instead of forcing every department to
              work in isolation.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((item, index) => (
              <div
                key={item.title}
                className="group rounded-[20px] border border-[#dce6ee] bg-white p-6 shadow-[0_8px_30px_rgba(16,45,70,0.04)] transition duration-300 hover:-translate-y-1 hover:border-[#c4d8e8] hover:shadow-[0_16px_40px_rgba(16,45,70,0.08)]"
              >
                <span className="text-[11px] font-extrabold text-[#155eef]">
                  0{index + 1}
                </span>

                <h3 className="mt-3 text-[19px] font-extrabold tracking-[-0.02em] text-[#0b1b2b]">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-[1.7] text-[#607083]">
                  {item.description}
                </p>

                
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMMON FOUNDATION */}
      <section className="bg-white py-[72px] md:py-[96px]">
        <div className="mx-auto grid w-[calc(100%-28px)] max-w-[1180px] items-center gap-12 md:w-[calc(100%-40px)] lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <span className="inline-flex rounded-full border border-[#cfe0ee] bg-[#f5faff] px-3 py-2 text-[11px] font-bold uppercase tracking-[0.08em] text-[#15519d]">
              One operating model
            </span>

            <h2 className="mt-4 text-[clamp(34px,4vw,52px)] font-extrabold leading-[1.06] tracking-[-0.04em] text-[#0b1b2b]">
              Different workflows.
              <br />
              One way to manage them.
            </h2>

            <p className="mt-5 text-[16px] leading-[1.75] text-[#607083]">
              Qrbuddy modules share the same operational foundation, allowing
              organizations to create consistency across departments without
              forcing every workflow into the same shape.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {[
              ["Ownership", "Every activity has a clear responsible owner."],
              ["SLA / TAT", "Make deadlines and response times visible."],
              ["Evidence", "Record checks, actions and completion proof."],
              ["Escalation", "Surface delays and exceptions before they grow."],
              ["Analytics", "Identify trends, gaps and recurring failures."],
              ["Continuous Improvement", "Turn operational data into action."],
            ].map(([title, description]) => (
              <div
                key={title}
                className="rounded-2xl border border-[#dce6ee] bg-[#f8fbfd] p-5"
              >
                <div className="flex items-start gap-3">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#e8f1ff] text-[#155eef]">
                    <CheckCircle2 size={16} />
                  </span>

                  <div>
                    <h3 className="text-sm font-extrabold text-[#0b1b2b]">
                      {title}
                    </h3>

                    <p className="mt-1.5 text-xs leading-5 text-[#607083]">
                      {description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OUTCOMES */}
      <section className="bg-[#071525] py-[72px] md:py-[96px]">
        <div className="mx-auto w-[calc(100%-28px)] max-w-[1180px] md:w-[calc(100%-40px)]">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <span className="inline-flex rounded-full border border-white/10 bg-white/[0.05] px-3 py-2 text-[11px] font-bold uppercase tracking-[0.08em] text-[#86b5e7]">
                The outcome
              </span>

              <h2 className="mt-4 text-[clamp(34px,4vw,52px)] font-extrabold leading-[1.06] tracking-[-0.04em] text-white">
                Move from
                <br />
                person-dependent operations
                <br />
                to process-driven execution.
              </h2>

              <p className="mt-5 max-w-[620px] text-[16px] leading-[1.75] text-slate-400">
                Operational excellence is not about adding more tools. It is
                about creating a reliable system for getting work done,
                measuring execution and continuously improving the way teams
                operate.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {outcomes.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.045] p-4"
                >
                  <CheckCircle2
                    size={18}
                    className="shrink-0 text-emerald-400"
                  />

                  <span className="text-sm font-semibold text-slate-200">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* INDUSTRY LINK */}
      <section className="bg-white py-[72px] md:py-[92px]">
        <div className="mx-auto max-w-[850px] px-5 text-center">
          <span className="inline-flex rounded-full border border-[#cfe0ee] bg-[#f5faff] px-3 py-2 text-[11px] font-bold uppercase tracking-[0.08em] text-[#15519d]">
            Built for different operating environments
          </span>

          <h2 className="mt-4 text-[clamp(32px,4vw,48px)] font-extrabold leading-[1.08] tracking-[-0.035em] text-[#0b1b2b]">
            Your industry may be different.
            <br />
            Your operating challenges are not.
          </h2>

          <p className="mx-auto mt-4 max-w-[700px] text-[16px] leading-[1.75] text-[#607083]">
            Qrbuddy can adapt to different organizational structures,
            departments and workflows while maintaining a consistent approach
            to ownership, execution, evidence and performance.
          </p>

          <Link
            href="/#industries"
            className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#155eef]"
          >
            Explore industries
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <CTA />
    </>
  );
}