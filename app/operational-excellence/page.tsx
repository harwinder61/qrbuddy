import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ClipboardCheck,
  Gauge,
  Layers3,
  LineChart,
  SearchCheck,
  ShieldCheck,
  Target,
  Users,
  Workflow,
  Zap,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Operational Excellence for Hospitals | Intellisia Technologies",
  description:
    "Build measurable operational excellence across hospital departments with SOP-driven workflows, accountability, service visibility, audits, compliance and continuous improvement.",
  keywords: [
    "hospital operational excellence",
    "operational excellence in hospitals",
    "hospital operations management",
    "hospital process improvement",
    "hospital workflow management",
    "hospital SOP management",
    "hospital quality management",
    "hospital performance management",
    "hospital service management",
    "Qrbuddy operational excellence",
  ],
  alternates: {
    canonical: "/operational-excellence",
  },
  openGraph: {
    title: "Operational Excellence for Hospitals | Intellisia Technologies",
    description:
      "Turn hospital processes into measurable, accountable and continuously improving workflows with Qrbuddy.",
    type: "website",
  },
};

const pillars = [
  {
    icon: Target,
    title: "Clear ownership",
    description:
      "Every request, task, exception and corrective action should have a clear operational owner.",
  },
  {
    icon: Workflow,
    title: "Standardised execution",
    description:
      "Turn SOPs, checklists and recurring processes into structured workflows that teams can follow.",
  },
  {
    icon: Gauge,
    title: "Measurable performance",
    description:
      "Track SLA, TAT, completion, audit scores and operational performance instead of relying on assumptions.",
  },
  {
    icon: SearchCheck,
    title: "Evidence & verification",
    description:
      "Create visibility into whether work was completed, checked and supported by the right evidence.",
  },
  {
    icon: ShieldCheck,
    title: "Risk & compliance",
    description:
      "Surface upcoming obligations, exceptions, findings and compliance-related operational gaps.",
  },
  {
    icon: LineChart,
    title: "Continuous improvement",
    description:
      "Use operational data to identify recurring problems and improve processes over time.",
  },
];

const transformation = [
  {
    before: "Manual follow-ups",
    after: "Structured workflows",
  },
  {
    before: "Unclear ownership",
    after: "Assigned accountability",
  },
  {
    before: "Disconnected SOPs",
    after: "SOP-driven execution",
  },
  {
    before: "Delayed visibility",
    after: "Real-time operational status",
  },
  {
    before: "Paper-based evidence",
    after: "Digital evidence trails",
  },
  {
    before: "Reactive problem solving",
    after: "Continuous improvement",
  },
];

const metrics = [
  {
    value: "SLA",
    label: "Service commitments",
    description: "Visibility into requests and operational response.",
  },
  {
    value: "TAT",
    label: "Turnaround time",
    description: "Understand how quickly work is being completed.",
  },
  {
    value: "SOP",
    label: "Process adherence",
    description: "Make standard procedures executable and measurable.",
  },
  {
    value: "CAPA",
    label: "Corrective action",
    description: "Move from findings to accountable improvement.",
  },
];

const workflow = [
  {
    number: "01",
    title: "Define",
    text: "Establish the process, SOP, ownership and expected outcome.",
  },
  {
    number: "02",
    title: "Execute",
    text: "Give teams a structured workflow to perform the work.",
  },
  {
    number: "03",
    title: "Measure",
    text: "Capture status, TAT, SLA, evidence and performance.",
  },
  {
    number: "04",
    title: "Review",
    text: "Identify gaps, exceptions, recurring failures and risks.",
  },
  {
    number: "05",
    title: "Improve",
    text: "Use operational insights to strengthen the process.",
  },
];

const outcomes = [
  "More accountable operational teams",
  "Greater visibility across departments",
  "Consistent SOP execution",
  "Better service response and turnaround",
  "Stronger audit and compliance readiness",
  "Evidence-backed operational decisions",
  "Faster identification of recurring problems",
  "A repeatable improvement cycle",
];

export default function OperationalExcellencePage() {
  return (
    <main className="bg-white">

      {/* ================================================================ */}
      {/* HERO */}
      {/* ================================================================ */}

      <section className="relative overflow-hidden border-b border-slate-100 bg-[#f6f9fc]">

        <div className="absolute -left-40 top-0 h-[420px] w-[420px] rounded-full bg-blue-100/50 blur-3xl" />

        <div className="absolute -right-40 bottom-0 h-[420px] w-[420px] rounded-full bg-cyan-100/40 blur-3xl" />

        <div className="relative mx-auto max-w-[1200px] px-5 pb-20 pt-20 sm:px-8 lg:px-10 lg:pb-28 lg:pt-28">

          <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">

            {/* Hero copy */}
            <div>

              <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-2 text-[10px] font-bold uppercase tracking-[0.16em] text-blue-600 shadow-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
                Hospital Operational Excellence
              </div>

              <h1 className="mt-7 text-4xl font-extrabold leading-[1.03] tracking-[-0.05em] text-[#0b1b2b] sm:text-5xl lg:text-6xl">

                Make hospital operations
                <span className="block text-blue-600">
                  measurable.
                </span>

              </h1>

              <p className="mt-6 max-w-2xl text-base leading-7 text-[#5d6e7f] sm:text-lg">
                Operational excellence is not simply about doing more work.
                It is about making the right work visible, accountable,
                standardised and continuously improvable.
              </p>

              <p className="mt-4 max-w-2xl text-md leading-6 text-slate-500">
                Qrbuddy provides the operational layer that connects workflows,
                SOPs, service requests, assets, audits, compliance and
                performance visibility.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">

                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-md font-bold text-white shadow-[0_10px_30px_rgba(37,99,235,0.2)] transition hover:bg-blue-700"
                >
                  Request a walkthrough
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>

                <Link
                  href="/qrbuddy"
                  className="inline-flex items-center rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-md font-bold text-slate-700 transition hover:border-blue-200 hover:text-blue-600"
                >
                  Explore Qrbuddy
                </Link>

              </div>

              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-xs font-semibold text-slate-600">

                {[
                  "Accountability",
                  "Standardisation",
                  "Measurement",
                  "Improvement",
                ].map((item) => (
                  <span
                    key={item}
                    className="flex items-center gap-2"
                  >
                    <CheckCircle2 className="h-4 w-4 text-blue-600" />
                    {item}
                  </span>
                ))}

              </div>

            </div>


            {/* Hero visual */}
            <div className="relative">

              <div className="absolute -inset-5 rounded-[36px] bg-blue-100/40 blur-2xl" />

              <div className="relative rounded-[26px] border border-slate-200 bg-white p-5 shadow-[0_25px_70px_rgba(15,23,42,0.12)]">

                <div className="flex items-center justify-between border-b border-slate-100 pb-4">

                  <div>

                    <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-blue-600">
                      Operational Excellence
                    </p>

                    <p className="mt-1 text-md font-bold text-[#0b1b2b]">
                      Hospital Performance Overview
                    </p>

                  </div>

                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <BarChart3 className="h-4 w-4" />
                  </div>

                </div>


                <div className="mt-5 grid grid-cols-2 gap-3">

                  <DashboardMetric
                    label="SLA performance"
                    value="94%"
                    trend="+6.2%"
                  />

                  <DashboardMetric
                    label="SOP adherence"
                    value="96%"
                    trend="+4.8%"
                  />

                  <DashboardMetric
                    label="Task completion"
                    value="91%"
                    trend="+8.1%"
                  />

                  <DashboardMetric
                    label="Audit readiness"
                    value="93%"
                    trend="+5.4%"
                  />

                </div>


                <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-4">

                  <div className="flex items-center justify-between">

                    <div>

                      <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
                        Improvement cycle
                      </p>

                      <p className="mt-1 text-md font-bold text-[#0b1b2b]">
                        Operational performance
                      </p>

                    </div>

                    <span className="rounded-full bg-emerald-50 px-2 py-1 text-[9px] font-bold text-emerald-600">
                      Improving
                    </span>

                  </div>


                  <div className="mt-5 flex h-28 items-end gap-2">

                    {[42, 50, 46, 58, 63, 59, 72, 70, 82, 79, 91, 96].map(
                      (height, index) => (
                        <div
                          key={index}
                          className="flex-1 rounded-t-md bg-blue-100"
                          style={{ height: `${height}%` }}
                        >
                          <div
                            className="h-full rounded-t-md bg-blue-500/70"
                            style={{
                              height:
                                index < 4
                                  ? "50%"
                                  : index < 8
                                    ? "70%"
                                    : "88%",
                            }}
                          />
                        </div>
                      )
                    )}

                  </div>

                </div>


                <div className="mt-4 rounded-xl border border-blue-100 bg-blue-50 p-4">

                  <div className="flex items-start gap-3">

                    <Zap className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />

                    <div>

                      <p className="text-xs font-bold text-[#0b1b2b]">
                        Improvement opportunity identified
                      </p>

                      <p className="mt-1 text-[10px] leading-5 text-slate-500">
                        Repeated service delays detected in one operational
                        workflow.
                      </p>

                    </div>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* ================================================================ */}
      {/* WHAT IS OPERATIONAL EXCELLENCE */}
      {/* ================================================================ */}

      <section className="mx-auto max-w-[1100px] px-5 py-20 sm:px-8 lg:py-28">

        <div className="mx-auto max-w-3xl text-center">

          <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-blue-600">
            What is operational excellence?
          </div>

          <h2 className="mt-4 text-3xl font-extrabold leading-[1.08] tracking-[-0.04em] text-[#0b1b2b] sm:text-4xl">
            A better way to run the work behind patient care.
          </h2>

          <p className="mt-5 text-base leading-7 text-slate-600">
            Hospitals depend on hundreds of operational processes every day.
            Operational excellence creates a structured way to make those
            processes visible, consistent, measurable and continuously
            improvable.
          </p>

        </div>


        <div className="mt-12 grid gap-5 md:grid-cols-3">

          {pillars.map((pillar) => {
            const Icon = pillar.icon;

            return (
              <div
                key={pillar.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_20px_50px_rgba(15,23,42,0.07)]"
              >

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <Icon className="h-5 w-5" />
                </div>

                <h3 className="mt-6 text-lg font-bold text-[#0b1b2b]">
                  {pillar.title}
                </h3>

                <p className="mt-2 text-md leading-6 text-slate-500">
                  {pillar.description}
                </p>

              </div>
            );
          })}

        </div>

      </section>


      {/* ================================================================ */}
      {/* FROM REACTIVE TO PROACTIVE */}
      {/* ================================================================ */}

      <section className="border-y border-slate-100 bg-[#f6f9fc]">

        <div className="mx-auto max-w-[1100px] px-5 py-20 sm:px-8 lg:py-28">

          <div className="mx-auto max-w-3xl text-center">

            <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-blue-600">
              The transformation
            </div>

            <h2 className="mt-4 text-3xl font-extrabold tracking-[-0.04em] text-[#0b1b2b] sm:text-4xl">
              From reactive operations to a controlled operating model.
            </h2>

            <p className="mt-5 text-base leading-7 text-slate-600">
              Replace disconnected follow-ups with structured workflows,
              accountability and operational visibility.
            </p>

          </div>


          <div className="mt-12 overflow-hidden rounded-[24px] border border-slate-200 bg-white">

            <div className="grid grid-cols-2 border-b border-slate-200 bg-slate-50">

              <div className="px-5 py-4 text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400 sm:px-7">
                Traditional approach
              </div>

              <div className="border-l border-slate-200 px-5 py-4 text-[10px] font-bold uppercase tracking-[0.14em] text-blue-600 sm:px-7">
                Operational excellence approach
              </div>

            </div>


            {transformation.map((item, index) => (
              <div
                key={item.before}
                className={`grid grid-cols-2 ${
                  index !== transformation.length - 1
                    ? "border-b border-slate-100"
                    : ""
                }`}
              >

                <div className="flex items-center gap-3 px-5 py-4 sm:px-7 sm:py-5">

                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-slate-300" />

                  <span className="text-xs font-semibold text-slate-500 sm:text-md">
                    {item.before}
                  </span>

                </div>

                <div className="flex items-center gap-3 border-l border-slate-100 bg-blue-50/30 px-5 py-4 sm:px-7 sm:py-5">

                  <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-600" />

                  <span className="text-xs font-bold text-[#0b1b2b] sm:text-md">
                    {item.after}
                  </span>

                </div>

              </div>
            ))}

          </div>

        </div>

      </section>


      {/* ================================================================ */}
      {/* OPERATING CYCLE */}
      {/* ================================================================ */}

      <section className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 lg:px-10 lg:py-28">

        <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:items-center">

          <div>

            <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-blue-600">
              Continuous improvement
            </div>

            <h2 className="mt-4 text-3xl font-extrabold leading-[1.08] tracking-[-0.04em] text-[#0b1b2b] sm:text-4xl">
              Excellence is a cycle, not a one-time project.
            </h2>

            <p className="mt-5 text-md leading-7 text-slate-500 sm:text-base">
              The goal is not simply to digitise an existing process. It is
              to create an operational feedback loop where teams can execute,
              measure, review and improve.
            </p>

          </div>


          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">

            {workflow.map((step, index) => (
              <div
                key={step.number}
                className="relative rounded-2xl border border-slate-200 bg-white p-5"
              >

                <span className="text-[11px] font-extrabold text-blue-600">
                  {step.number}
                </span>

                <h3 className="mt-5 text-base font-bold text-[#0b1b2b]">
                  {step.title}
                </h3>

                <p className="mt-2 text-xs leading-5 text-slate-500">
                  {step.text}
                </p>

                {index < workflow.length - 1 && (
                  <ArrowRight className="absolute -right-3 top-1/2 z-10 hidden h-4 w-4 -translate-y-1/2 text-blue-400 lg:block" />
                )}

              </div>
            ))}

          </div>

        </div>

      </section>


      {/* ================================================================ */}
      {/* MEASUREMENT */}
      {/* ================================================================ */}

      <section className="bg-[#071525]">

        <div className="mx-auto max-w-[1100px] px-5 py-20 sm:px-8 lg:py-28">

          <div className="mx-auto max-w-3xl text-center">

            <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-blue-400">
              Measure what matters
            </div>

            <h2 className="mt-4 text-3xl font-extrabold tracking-[-0.04em] text-white sm:text-4xl">
              Operational excellence needs measurable signals.
            </h2>

            <p className="mt-5 text-base leading-7 text-slate-400">
              Qrbuddy helps bring operational indicators together so
              management teams can understand what is happening and where
              attention is needed.
            </p>

          </div>


          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

            {metrics.map((metric) => (
              <div
                key={metric.value}
                className="rounded-2xl border border-white/10 bg-white/[0.04] p-6"
              >

                <div className="text-3xl font-extrabold tracking-tight text-blue-400">
                  {metric.value}
                </div>

                <h3 className="mt-4 text-md font-bold text-white">
                  {metric.label}
                </h3>

                <p className="mt-2 text-xs leading-5 text-slate-400">
                  {metric.description}
                </p>

              </div>
            ))}

          </div>

        </div>

      </section>


      {/* ================================================================ */}
      {/* QRBUDDY CONNECTION */}
      {/* ================================================================ */}

      <section className="mx-auto max-w-[1100px] px-5 py-20 sm:px-8 lg:py-28">

        <div className="overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-[0_20px_60px_rgba(15,23,42,0.06)]">

          <div className="grid lg:grid-cols-[0.85fr_1.15fr]">

            <div className="bg-blue-600 p-8 sm:p-10 lg:p-12">

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/15 text-white">
                <Layers3 className="h-6 w-6" />
              </div>

              <p className="mt-8 text-[10px] font-bold uppercase tracking-[0.16em] text-blue-100">
                Powered by Qrbuddy
              </p>

              <h2 className="mt-4 text-3xl font-extrabold leading-[1.08] tracking-[-0.035em] text-white">
                Put operational excellence into everyday workflows.
              </h2>

              <p className="mt-5 text-md leading-6 text-blue-100">
                Qrbuddy connects the operational processes that hospitals
                manage every day into a structured digital operating layer.
              </p>

              <Link
                href="/qrbuddy"
                className="group mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-md font-bold text-blue-600 transition hover:bg-blue-50"
              >
                Explore Qrbuddy
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>

            </div>


            <div className="p-8 sm:p-10 lg:p-12">

              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-blue-600">
                Operational foundation
              </p>

              <h3 className="mt-4 text-2xl font-extrabold tracking-[-0.03em] text-[#0b1b2b]">
                Connect the pieces that make hospital operations work.
              </h3>

              <div className="mt-7 grid gap-3 sm:grid-cols-2">

                {[
                  "Service requests",
                  "SOPs & checklists",
                  "Assets & maintenance",
                  "Audits & quality",
                  "Compliance",
                  "Feedback & experience",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-600" />

                    <span className="text-xs font-bold text-slate-700">
                      {item}
                    </span>
                  </div>
                ))}

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* ================================================================ */}
      {/* OUTCOMES */}
      {/* ================================================================ */}

      <section className="border-y border-slate-100 bg-[#f6f9fc]">

        <div className="mx-auto max-w-[1100px] px-5 py-20 sm:px-8 lg:py-24">

          <div className="mx-auto max-w-3xl text-center">

            <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-blue-600">
              The outcome
            </div>

            <h2 className="mt-4 text-3xl font-extrabold tracking-[-0.04em] text-[#0b1b2b] sm:text-4xl">
              Better control over the work behind healthcare delivery.
            </h2>

          </div>


          <div className="mx-auto mt-10 grid max-w-4xl gap-3 sm:grid-cols-2">

            {outcomes.map((outcome) => (
              <div
                key={outcome}
                className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-5 py-4"
              >
                <CheckCircle2 className="h-5 w-5 shrink-0 text-blue-600" />

                <span className="text-md font-semibold text-slate-700">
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

            <div className="absolute -left-20 -top-20 h-60 w-60 rounded-full bg-blue-600/20 blur-3xl" />

            <div className="absolute -bottom-20 -right-20 h-60 w-60 rounded-full bg-cyan-500/10 blur-3xl" />

            <div className="relative">

              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-blue-400">
                <ClipboardCheck className="h-6 w-6" />
              </div>

              <h2 className="mx-auto mt-6 max-w-2xl text-3xl font-extrabold tracking-[-0.035em] text-white sm:text-4xl">
                Ready to build a more measurable operating model?
              </h2>

              <p className="mx-auto mt-4 max-w-xl text-md leading-6 text-slate-400 sm:text-base">
                Talk to the Intellisia Technologies team about your hospital's
                operational priorities and explore Qrbuddy.
              </p>

              <div className="mt-8 flex flex-wrap justify-center gap-3">

                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-md font-bold text-white transition hover:bg-blue-500"
                >
                  Request a walkthrough
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>

                <Link
                  href="/hospital-operations"
                  className="inline-flex items-center rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-md font-bold text-white transition hover:bg-white/10"
                >
                  Explore hospital operations
                </Link>

              </div>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}


/* ====================================================================== */
/* DASHBOARD METRIC                                                       */
/* ====================================================================== */

function DashboardMetric({
  label,
  value,
  trend,
}: {
  label: string;
  value: string;
  trend: string;
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">

      <p className="text-[8px] font-bold uppercase tracking-[0.1em] text-slate-400">
        {label}
      </p>

      <div className="mt-2 flex items-end justify-between gap-2">

        <p className="text-xl font-extrabold tracking-tight text-[#0b1b2b]">
          {value}
        </p>

        <span className="rounded-full bg-emerald-50 px-1.5 py-0.5 text-[8px] font-bold text-emerald-600">
          {trend}
        </span>

      </div>

    </div>
  );
}