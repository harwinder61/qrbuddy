import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ClipboardCheck,
  Clock3,
  FileCheck2,
  Layers3,
  ShieldCheck,
  Users,
  Wrench,
  Workflow,
  AlertTriangle,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Hospital Operations Software | Qrbuddy",
  description:
    "Qrbuddy is a hospital operational excellence platform that connects service requests, SOPs, assets, audits, compliance and service experience into measurable workflows.",
  keywords: [
    "hospital operations software",
    "hospital operational excellence",
    "hospital workflow management software",
    "hospital operations management",
    "hospital service management software",
    "hospital SOP management",
    "hospital helpdesk software",
    "hospital asset management",
    "hospital audit management",
    "hospital compliance software",
  ],
  alternates: {
    canonical: "/hospital-operations",
  },
  openGraph: {
    title: "Hospital Operations Software | Qrbuddy",
    description:
      "Turn complex hospital operations into simple, SOP-driven, measurable workflows.",
    type: "website",
  },
};

const operationalAreas = [
  {
    icon: Workflow,
    title: "Service Management",
    description:
      "Capture service requests, tasks and exceptions and route them to the right operational owner.",
    href: "/modules/helpdesk",
  },
  {
    icon: ClipboardCheck,
    title: "SOP Execution",
    description:
      "Convert SOPs and checklists into structured workflows that teams can execute and verify.",
    href: "/modules/sops",
  },
  {
    icon: Wrench,
    title: "Asset Management",
    description:
      "Bring asset health, preventive maintenance, breakdowns and service records into operational visibility.",
    href: "/modules/assets",
  },
  {
    icon: FileCheck2,
    title: "Audits & Quality",
    description:
      "Structure audits, findings, evidence and corrective actions for greater operational control.",
    href: "/modules/audits",
  },
  {
    icon: ShieldCheck,
    title: "Compliance",
    description:
      "Track compliance requirements, due dates, expiries and operational follow-up.",
    href: "/modules/compliance",
  },
  {
    icon: Users,
    title: "Service Experience",
    description:
      "Connect feedback and service issues with accountable workflows and recovery actions.",
    href: "/modules/feedback",
  },
];

const operatingModel = [
  {
    number: "01",
    title: "Request",
    description:
      "Capture every service need, task or operational exception.",
  },
  {
    number: "02",
    title: "Assign",
    description:
      "Route the work to the right owner with TAT and SLA expectations.",
  },
  {
    number: "03",
    title: "Execute",
    description:
      "Guide teams through SOP-driven workflows and checklists.",
  },
  {
    number: "04",
    title: "Verify",
    description:
      "Capture evidence, checks and supervisor validation.",
  },
  {
    number: "05",
    title: "Improve",
    description:
      "Analyse trends, gaps and recurring operational failures.",
  },
];

const managementAreas = [
  {
    title: "Service",
    items: ["Open requests", "SLA breaches", "TAT", "Escalations"],
  },
  {
    title: "People",
    items: ["Task ownership", "Workload", "Department performance"],
  },
  {
    title: "Assets",
    items: ["Asset health", "PPM", "Breakdowns", "AMC / CMC"],
  },
  {
    title: "Quality",
    items: ["Audit scores", "CAPA", "Feedback", "Service recovery"],
  },
  {
    title: "Risk",
    items: ["Compliance due dates", "Expiries", "Legal cases"],
  },
  {
    title: "Operations",
    items: ["F&B orders", "Gatepasses", "Operational exceptions"],
  },
];

const outcomes = [
  "Clear ownership of operational work",
  "Better visibility into SLA and TAT",
  "SOP-driven execution instead of manual follow-up",
  "Evidence-based verification",
  "Connected operational data",
  "Identification of recurring gaps and failures",
];

export default function HospitalOperationsPage() {
  return (
    <main className="bg-white">

      {/* ================================================================ */}
      {/* HERO */}
      {/* ================================================================ */}

      <section className="relative overflow-hidden border-b border-slate-100 bg-[#f6f9fc]">

        <div className="absolute -left-32 top-10 h-80 w-80 rounded-full bg-blue-100/50 blur-3xl" />

        <div className="absolute -right-40 top-20 h-96 w-96 rounded-full bg-cyan-100/40 blur-3xl" />

        <div className="relative mx-auto max-w-[1200px] px-5 pb-20 pt-20 sm:px-8 lg:px-10 lg:pb-28 lg:pt-28">

          <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">

            {/* Copy */}
            <div>

              <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-blue-600 shadow-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
                Hospital Operations
              </div>

              <h1 className="mt-7 text-4xl font-extrabold leading-[1.04] tracking-[-0.045em] text-[#0b1b2b] sm:text-5xl lg:text-6xl">
                Turn complex hospital operations into
                <span className="block text-blue-600">
                  measurable execution.
                </span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-7 text-[#5d6e7f] sm:text-lg">
                Qrbuddy connects service requests, SOPs, assets, audits,
                compliance and service experience into one digital operating
                layer for hospital support operations.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">

                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-md font-bold text-white shadow-[0_10px_30px_rgba(37,99,235,0.2)] transition hover:bg-blue-700"
                >
                  Request a walkthrough

                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>

                <Link
                  href="/qrbuddy"
                  className="inline-flex items-center rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-md font-bold text-slate-700 transition hover:border-blue-200 hover:text-blue-600"
                >
                  Explore Qrbuddy
                </Link>

              </div>

              {/* Trust factors */}
              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3">

                {[
                  "Ownership",
                  "SLA / TAT",
                  "Evidence",
                  "Analytics",
                ].map((item) => (
                  <span
                    key={item}
                    className="flex items-center gap-2 text-xs font-semibold text-slate-600"
                  >
                    <CheckCircle2 className="h-4 w-4 text-blue-600" />
                    {item}
                  </span>
                ))}

              </div>

            </div>


            {/* Dashboard */}
            <div className="relative">

              <div className="absolute -inset-5 rounded-[35px] bg-blue-100/40 blur-2xl" />

              <div className="relative overflow-hidden rounded-[24px] border border-slate-200 bg-white shadow-[0_25px_70px_rgba(15,23,42,0.12)]">

                {/* Dashboard header */}
                <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">

                  <div>
                    <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-blue-600">
                      Qrbuddy
                    </p>

                    <p className="mt-1 text-md font-bold text-[#0b1b2b]">
                      Management Command Centre
                    </p>
                  </div>

                  <span className="flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[9px] font-bold text-emerald-600">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    Live operations
                  </span>

                </div>


                <div className="bg-[#f8fafc] p-5">

                  {/* Metrics */}
                  <div className="grid grid-cols-3 gap-3">

                    <Metric
                      label="Open requests"
                      value="128"
                    />

                    <Metric
                      label="SLA breaches"
                      value="07"
                      danger
                    />

                    <Metric
                      label="Audit score"
                      value="94%"
                    />

                  </div>


                  {/* Chart */}
                  <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4">

                    <div className="flex items-center justify-between">

                      <div>
                        <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
                          Operational performance
                        </p>

                        <p className="mt-1 text-md font-bold text-[#0b1b2b]">
                          Requests & resolution
                        </p>
                      </div>

                      <BarChart3 className="h-4 w-4 text-blue-500" />

                    </div>

                    <div className="mt-5 flex h-28 items-end gap-2">

                      {[45, 62, 52, 76, 58, 88, 72, 94, 81, 100, 87, 96].map(
                        (height, index) => (
                          <div
                            key={index}
                            className="flex-1 rounded-t-md bg-blue-100"
                            style={{
                              height: `${height}%`,
                            }}
                          >
                            <div
                              className="h-full rounded-t-md bg-blue-500/70"
                              style={{
                                height:
                                  index % 3 === 0
                                    ? "70%"
                                    : index % 2 === 0
                                      ? "55%"
                                      : "82%",
                              }}
                            />
                          </div>
                        )
                      )}

                    </div>

                  </div>


                  {/* Bottom metrics */}
                  <div className="mt-4 grid grid-cols-3 gap-3">

                    <Metric
                      label="Assets healthy"
                      value="96%"
                    />

                    <Metric
                      label="Compliance due"
                      value="12"
                    />

                    <Metric
                      label="Recovery"
                      value="91%"
                    />

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* ================================================================ */}
      {/* PROBLEM */}
      {/* ================================================================ */}

      <section className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 lg:px-10 lg:py-28">

        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">

          <div>

            <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-blue-600">
              The hospital operations problem
            </div>

            <h2 className="mt-4 text-3xl font-extrabold leading-[1.08] tracking-[-0.035em] text-[#0b1b2b] sm:text-4xl">
              Hospitals do not lack processes.
              <span className="block text-slate-400">
                They need a system to execute them.
              </span>
            </h2>

          </div>


          <div>

            <p className="text-base leading-7 text-slate-600">
              Multiple departments, vendors and support teams execute
              hundreds of activities every day. Complaints, checklists,
              maintenance, audits and compliance can easily become
              disconnected across tools and manual follow-ups.
            </p>

            <div className="mt-7 grid gap-3 sm:grid-cols-2">

              {[
                "Manual follow-ups",
                "Unclear ownership",
                "Delayed service",
                "SLA / TAT gaps",
                "Asset downtime",
                "Compliance exposure",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3"
                >
                  <AlertTriangle className="h-4 w-4 shrink-0 text-amber-500" />

                  <span className="text-md font-semibold text-slate-700">
                    {item}
                  </span>
                </div>
              ))}

            </div>

          </div>

        </div>

      </section>


      {/* ================================================================ */}
      {/* SOLUTION */}
      {/* ================================================================ */}

      <section className="border-y border-slate-100 bg-[#f6f9fc]">

        <div className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 lg:px-10 lg:py-28">

          <div className="mx-auto max-w-3xl text-center">

            <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-blue-600">
              One operational layer
            </div>

            <h2 className="mt-4 text-3xl font-extrabold tracking-[-0.035em] text-[#0b1b2b] sm:text-4xl">
              Connect the work happening across your hospital.
            </h2>

            <p className="mt-5 text-base leading-7 text-slate-600">
              Qrbuddy connects people, processes, assets, SOPs, audits and
              compliance into one operational model.
            </p>

          </div>


          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">

            {operationalAreas.map((area) => {
              const Icon = area.icon;

              return (
                <Link
                  key={area.title}
                  href={area.href}
                  className="group rounded-2xl border border-slate-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_20px_50px_rgba(15,23,42,0.07)]"
                >

                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>

                  <h3 className="mt-6 text-lg font-bold text-[#0b1b2b]">
                    {area.title}
                  </h3>

                  <p className="mt-2 text-md leading-6 text-slate-500">
                    {area.description}
                  </p>

                  <div className="mt-5 flex items-center gap-1.5 text-xs font-bold text-blue-600">
                    Explore capability
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </div>

                </Link>
              );
            })}

          </div>

        </div>

      </section>


      {/* ================================================================ */}
      {/* OPERATING MODEL */}
      {/* ================================================================ */}

      <section className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 lg:px-10 lg:py-28">

        <div className="mx-auto max-w-3xl text-center">

          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-blue-600">
            <Workflow className="h-3.5 w-3.5" />
            One operating model
          </div>

          <h2 className="mt-5 text-3xl font-extrabold tracking-[-0.04em] text-[#0b1b2b] sm:text-4xl lg:text-5xl">
            Request → Assign → Execute
            <span className="block">
              → Verify → Improve
            </span>
          </h2>

          <p className="mt-5 text-base leading-7 text-slate-600">
            Move hospital operations from person-dependent follow-up to
            process-driven execution.
          </p>

        </div>


        <div className="mt-12 grid gap-4 md:grid-cols-5">

          {operatingModel.map((step, index) => (
            <div
              key={step.number}
              className="relative rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_8px_30px_rgba(15,23,42,0.04)]"
            >

              <div className="text-md font-extrabold text-blue-600">
                {step.number}
              </div>

              <h3 className="mt-6 text-lg font-bold text-[#0b1b2b]">
                {step.title}
              </h3>

              <p className="mt-2 text-md leading-6 text-slate-500">
                {step.description}
              </p>

              {index < operatingModel.length - 1 && (
                <ArrowRight className="absolute -right-3 top-1/2 z-10 hidden h-5 w-5 -translate-y-1/2 text-blue-400 md:block" />
              )}

            </div>
          ))}

        </div>

      </section>


      {/* ================================================================ */}
      {/* MANAGEMENT COMMAND CENTRE */}
      {/* ================================================================ */}

      <section className="border-y border-slate-100 bg-[#071525]">

        <div className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 lg:px-10 lg:py-28">

          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">

            <div>

              <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-blue-400">
                Management visibility
              </div>

              <h2 className="mt-4 text-3xl font-extrabold leading-[1.08] tracking-[-0.035em] text-white sm:text-4xl">
                One operational truth across the hospital.
              </h2>

              <p className="mt-5 text-md leading-7 text-slate-400 sm:text-base">
                Bring service, people, assets, quality, risk and operational
                exceptions into one management view.
              </p>

              <Link
                href="/qrbuddy"
                className="group mt-7 inline-flex items-center gap-2 text-md font-bold text-blue-400"
              >
                See the Qrbuddy platform

                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>

            </div>


            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">

              {managementAreas.map((area) => (
                <div
                  key={area.title}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] p-5"
                >

                  <div className="flex items-center justify-between">

                    <h3 className="text-md font-bold text-white">
                      {area.title}
                    </h3>

                    <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />

                  </div>

                  <div className="mt-4 space-y-2">

                    {area.items.map((item) => (
                      <div
                        key={item}
                        className="flex items-center gap-2 text-[11px] text-slate-400"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 text-blue-400" />
                        {item}
                      </div>
                    ))}

                  </div>

                </div>
              ))}

            </div>

          </div>

        </div>

      </section>


      {/* ================================================================ */}
      {/* OUTCOMES */}
      {/* ================================================================ */}

      <section className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 lg:px-10 lg:py-28">

        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">

          <div>

            <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-blue-600">
              What changes
            </div>

            <h2 className="mt-4 text-3xl font-extrabold leading-[1.08] tracking-[-0.035em] text-[#0b1b2b] sm:text-4xl">
              From manual operations to measurable operational excellence.
            </h2>

            <p className="mt-5 text-md leading-7 text-slate-500 sm:text-base">
              Qrbuddy is designed to make operational work more visible,
              accountable and improvable.
            </p>

          </div>


          <div className="grid gap-3 sm:grid-cols-2">

            {outcomes.map((outcome) => (
              <div
                key={outcome}
                className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-5"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />

                <span className="text-md font-semibold leading-6 text-slate-700">
                  {outcome}
                </span>
              </div>
            ))}

          </div>

        </div>

      </section>


      {/* ================================================================ */}
      {/* CTA */}
      {/* ================================================================ */}

      <section className="bg-[#f6f9fc]">

        <div className="mx-auto max-w-[1100px] px-5 py-16 sm:px-8 lg:py-20">

          <div className="relative overflow-hidden rounded-[28px] bg-[#0b1b2b] px-7 py-12 text-center sm:px-12">

            <div className="absolute -left-20 -top-20 h-56 w-56 rounded-full bg-blue-600/20 blur-3xl" />

            <div className="absolute -bottom-24 -right-20 h-64 w-64 rounded-full bg-cyan-500/10 blur-3xl" />

            <div className="relative">

              <Clock3 className="mx-auto h-8 w-8 text-blue-400" />

              <h2 className="mx-auto mt-5 max-w-2xl text-3xl font-extrabold tracking-[-0.035em] text-white sm:text-4xl">
                See how Qrbuddy can fit your hospital operations.
              </h2>

              <p className="mx-auto mt-4 max-w-xl text-md leading-6 text-slate-400 sm:text-base">
                Explore the operating model, workflows and modules with the
                Intellisia Technologies team.
              </p>

              <div className="mt-8 flex flex-wrap justify-center gap-3">

                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-md font-bold text-white transition hover:bg-blue-500"
                >
                  Request a walkthrough

                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>

                <Link
                  href="/use-cases"
                  className="inline-flex items-center rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-md font-bold text-white transition hover:bg-white/10"
                >
                  Explore hospital use cases
                </Link>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* ================================================================ */}
      {/* FAQ / SEO INTERNAL LINKS */}
      {/* ================================================================ */}

      <section className="border-t border-slate-100 bg-white">

        <div className="mx-auto max-w-[1000px] px-5 py-14 text-center sm:px-8">

          <p className="text-md text-slate-500">
            Learn more about Qrbuddy and hospital operational excellence.
          </p>

          <div className="mt-4 flex flex-wrap justify-center gap-x-6 gap-y-2 text-md font-bold">

            <Link
              href="/faq"
              className="text-blue-600 transition hover:text-blue-700"
            >
              Frequently Asked Questions
            </Link>

            <Link
              href="/#modules"
              className="text-blue-600 transition hover:text-blue-700"
            >
              Explore Modules
            </Link>

            <Link
              href="/#use-cases"
              className="text-blue-600 transition hover:text-blue-700"
            >
              Hospital Use Cases
            </Link>

            <Link
              href="/blog"
              className="text-blue-600 transition hover:text-blue-700"
            >
              Hospital Operations Blog
            </Link>

          </div>

        </div>

      </section>

    </main>
  );
}


/* ====================================================================== */
/* Metric Component                                                       */
/* ====================================================================== */

function Metric({
  label,
  value,
  danger = false,
}: {
  label: string;
  value: string;
  danger?: boolean;
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-3">

      <div className="flex items-center justify-between">

        <p className="text-[8px] font-semibold uppercase tracking-wide text-slate-400">
          {label}
        </p>

        {danger && (
          <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
        )}

      </div>

      <p
        className={`mt-2 text-xl font-extrabold tracking-tight ${
          danger ? "text-red-500" : "text-[#0b1b2b]"
        }`}
      >
        {value}
      </p>

    </div>
  );
}