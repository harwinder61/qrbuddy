import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  Layers3,
  Target,
  Workflow,
  BarChart3,
  ShieldCheck,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About Us | Intellisia Technologies",
  description:
    "Learn about Intellisia Technologies and our approach to improving hospital operational excellence through structured, measurable digital workflows with Qrbuddy.",
  keywords: [
    "Intellisia Technologies",
    "Qrbuddy",
    "hospital technology company",
    "hospital operations technology",
    "hospital operational excellence",
    "hospital workflow software",
    "healthcare operations software",
  ],
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Intellisia Technologies | Qrbuddy",
    description:
      "Building digital operating workflows for better hospital operational excellence.",
    type: "website",
  },
};

const principles = [
  {
    icon: Workflow,
    title: "Make work executable",
    description:
      "Turn operational processes and SOPs into structured workflows that teams can actually execute.",
  },
  {
    icon: Target,
    title: "Create accountability",
    description:
      "Give activities clear ownership, turnaround expectations and escalation paths.",
  },
  {
    icon: Eye,
    title: "Make operations visible",
    description:
      "Bring operational activity, exceptions, performance and evidence into management visibility.",
  },
  {
    icon: BarChart3,
    title: "Improve continuously",
    description:
      "Use operational data, audits and feedback to identify gaps and strengthen processes.",
  },
];

const operatingModel = [
  {
    number: "01",
    title: "Standardize",
    description: "Define SOPs, roles and service standards.",
  },
  {
    number: "02",
    title: "Digitize",
    description: "Convert processes into workflows and checklists.",
  },
  {
    number: "03",
    title: "Execute",
    description: "Assign work with ownership and TAT.",
  },
  {
    number: "04",
    title: "Monitor",
    description: "Track SLA, compliance, assets and performance.",
  },
  {
    number: "05",
    title: "Audit",
    description: "Identify deviations with evidence.",
  },
  {
    number: "06",
    title: "Improve",
    description: "Drive corrective actions and strengthen the process.",
  },
];

const capabilities = [
  "Service management",
  "SOP execution",
  "Asset management",
  "Audits",
  "Compliance",
  "Service experience",
];

export default function AboutPage() {
  return (
    <main className="bg-white">

      {/* ================================================================ */}
      {/* HERO */}
      {/* ================================================================ */}

      <section className="relative overflow-hidden border-b border-slate-100 bg-[#f6f9fc]">

        <div className="absolute -left-32 top-10 h-80 w-80 rounded-full bg-blue-100/50 blur-3xl" />

        <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-cyan-100/40 blur-3xl" />

        <div className="relative mx-auto max-w-[1200px] px-5 pb-20 pt-20 sm:px-8 lg:px-10 lg:pb-28 lg:pt-28">

          <div className="mx-auto max-w-4xl text-center">

            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-blue-600 shadow-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
              About Intellisia Technologies
            </div>

            <h1 className="mt-7 text-4xl font-extrabold leading-[1.04] tracking-[-0.045em] text-[#0b1b2b] sm:text-5xl lg:text-6xl">
              Building better systems
              <span className="block text-blue-600">
                for hospital operations.
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-3xl text-base leading-7 text-[#5d6e7f] sm:text-lg">
              Intellisia Technologies is focused on helping hospitals turn
              complex operational processes into structured, accountable and
              measurable digital workflows.
            </p>

            <div className="mt-9 flex flex-wrap justify-center gap-3">

              <Link
                href="/qrbuddy"
                className="group inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-bold text-white shadow-[0_10px_30px_rgba(37,99,235,0.2)] transition hover:bg-blue-700"
              >
                Explore Qrbuddy

                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-bold text-slate-700 transition hover:border-blue-200 hover:text-blue-600"
              >
                Request a walkthrough
              </Link>

            </div>

          </div>

        </div>
      </section>


      {/* ================================================================ */}
      {/* THE PROBLEM WE FOCUS ON */}
      {/* ================================================================ */}

      <section className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 lg:px-10 lg:py-28">

        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">

          <div>

            <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-blue-600">
              Why we exist
            </div>

            <h2 className="mt-4 text-3xl font-extrabold leading-[1.08] tracking-[-0.035em] text-[#0b1b2b] sm:text-4xl">
              Clinical excellence depends on operational excellence around it.
            </h2>

          </div>

          <div className="space-y-5">

            <p className="text-base leading-7 text-slate-600">
              Hospitals bring together multiple departments, vendors and
              support teams that execute hundreds of activities every day.
              When these activities are managed through disconnected tools
              and manual follow-up, operational visibility becomes difficult.
            </p>

            <p className="text-base leading-7 text-slate-600">
              The result can be unclear ownership, delayed service,
              operational gaps, compliance exposure, asset downtime and
              inconsistent service experiences.
            </p>

            <div className="rounded-2xl border border-blue-100 bg-blue-50/60 p-5">

              <div className="flex gap-3">

                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />

                <div>
                  <p className="text-sm font-bold text-[#0b1b2b]">
                    The operational challenge
                  </p>

                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    Hospitals may already have SOPs. The challenge is making
                    those SOPs executable, accountable and measurable in
                    everyday operations.
                  </p>
                </div>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* ================================================================ */}
      {/* OUR APPROACH */}
      {/* ================================================================ */}

      <section className="border-y border-slate-100 bg-[#f6f9fc]">

        <div className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 lg:px-10 lg:py-28">

          <div className="mx-auto max-w-3xl text-center">

            <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-blue-600">
              Our approach
            </div>

            <h2 className="mt-4 text-3xl font-extrabold tracking-[-0.035em] text-[#0b1b2b] sm:text-4xl">
              From processes to operational excellence.
            </h2>

            <p className="mt-5 text-base leading-7 text-slate-600">
              We believe hospital operations become stronger when processes
              are standardized, digitized, executed, monitored and improved
              as one connected operating model.
            </p>

          </div>


          {/* Operating Model */}
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

            {operatingModel.map((item) => (
              <div
                key={item.number}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_8px_30px_rgba(15,23,42,0.04)]"
              >

                <div className="flex items-center justify-between">

                  <span className="text-sm font-extrabold text-blue-600">
                    {item.number}
                  </span>

                  <span className="h-2 w-2 rounded-full bg-blue-500" />

                </div>

                <h3 className="mt-6 text-lg font-bold text-[#0b1b2b]">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  {item.description}
                </p>

              </div>
            ))}

          </div>

        </div>

      </section>


      {/* ================================================================ */}
      {/* QRBUDDY */}
      {/* ================================================================ */}

      <section className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 lg:px-10 lg:py-28">

        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">

          <div>

            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-blue-600">
              Our platform
            </div>

            <h2 className="mt-5 text-3xl font-extrabold leading-[1.08] tracking-[-0.035em] text-[#0b1b2b] sm:text-4xl">
              Qrbuddy is the operational layer built for hospitals.
            </h2>

            <p className="mt-5 text-base leading-7 text-slate-600">
              Qrbuddy connects hospital support operations through one
              operating model. It brings together service management, SOP
              execution, assets, audits, compliance and service experience
              instead of treating each activity as a disconnected process.
            </p>

            <p className="mt-4 text-base leading-7 text-slate-600">
              The platform is designed around the level where work actually
              happens: ownership, workflow, SLA/TAT, evidence, escalation
              and analytics.
            </p>

            <Link
              href="/qrbuddy"
              className="group mt-7 inline-flex items-center gap-2 text-sm font-bold text-blue-600"
            >
              Explore the Qrbuddy platform

              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
              />
            </Link>

          </div>


          {/* Platform card */}
          <div className="rounded-[28px] border border-slate-200 bg-[#f8fafc] p-5 sm:p-7">

            <div className="rounded-2xl bg-[#0b1b2b] p-6 text-white sm:p-8">

              <div className="flex items-center justify-between">

                <div>
                  <div className="text-[10px] font-bold uppercase tracking-[0.15em] text-blue-400">
                    Qrbuddy
                  </div>

                  <div className="mt-1 text-lg font-bold">
                    Hospital Operations
                  </div>
                </div>

                <Layers3 className="h-6 w-6 text-blue-400" />

              </div>

              <div className="mt-8 space-y-3">

                {capabilities.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-400" />

                    <span className="text-sm font-medium text-slate-300">
                      {item}
                    </span>
                  </div>
                ))}

              </div>

              <div className="mt-6 border-t border-white/10 pt-5">

                <div className="grid grid-cols-3 gap-3 text-center">

                  <div>
                    <div className="text-lg font-bold text-white">
                      SLA
                    </div>
                    <div className="mt-1 text-[9px] uppercase tracking-wider text-slate-500">
                      Visibility
                    </div>
                  </div>

                  <div>
                    <div className="text-lg font-bold text-white">
                      TAT
                    </div>
                    <div className="mt-1 text-[9px] uppercase tracking-wider text-slate-500">
                      Tracking
                    </div>
                  </div>

                  <div>
                    <div className="text-lg font-bold text-white">
                      Data
                    </div>
                    <div className="mt-1 text-[9px] uppercase tracking-wider text-slate-500">
                      Insights
                    </div>
                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* ================================================================ */}
      {/* PRINCIPLES */}
      {/* ================================================================ */}

      <section className="border-y border-slate-100 bg-white">

        <div className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 lg:px-10 lg:py-28">

          <div className="max-w-2xl">

            <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-blue-600">
              What guides us
            </div>

            <h2 className="mt-4 text-3xl font-extrabold tracking-[-0.035em] text-[#0b1b2b] sm:text-4xl">
              Four principles behind the platform.
            </h2>

          </div>


          <div className="mt-12 grid gap-5 md:grid-cols-2">

            {principles.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="group rounded-2xl border border-slate-200 p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_18px_50px_rgba(15,23,42,0.07)] sm:p-7"
                >

                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>

                  <h3 className="mt-6 text-lg font-bold text-[#0b1b2b]">
                    {item.title}
                  </h3>

                  <p className="mt-2 max-w-lg text-sm leading-6 text-slate-500">
                    {item.description}
                  </p>

                </div>
              );
            })}

          </div>

        </div>

      </section>


      {/* ================================================================ */}
      {/* PROMISE */}
      {/* ================================================================ */}

      <section className="bg-[#071525]">

        <div className="mx-auto max-w-[1000px] px-5 py-20 text-center sm:px-8 lg:py-24">

          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600/10 text-blue-400">
            <Target className="h-6 w-6" />
          </div>

          <div className="mt-6 text-[11px] font-bold uppercase tracking-[0.18em] text-blue-400">
            Our promise
          </div>

          <h2 className="mx-auto mt-4 max-w-3xl text-3xl font-extrabold leading-tight tracking-[-0.035em] text-white sm:text-4xl lg:text-5xl">
            Simplify operations.
            <br />
            Strengthen SOPs.
            <br />
            Build accountability.
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
            The goal is simple: help hospitals build greater control,
            consistency, accountability and visibility across their
            operational environment.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-3">

            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-blue-500"
            >
              Request a walkthrough

              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              />
            </Link>

            <Link
              href="/modules"
              className="inline-flex items-center rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white/10"
            >
              Explore modules
            </Link>

          </div>

        </div>

      </section>


      {/* ================================================================ */}
      {/* FAQ / NEXT STEP */}
      {/* ================================================================ */}

      <section className="bg-[#f6f9fc]">

        <div className="mx-auto max-w-[900px] px-5 py-16 text-center sm:px-8 lg:py-20">

          <p className="text-sm font-semibold text-slate-500">
            Want to understand how the platform fits your hospital?
          </p>

          <div className="mt-4 flex flex-wrap justify-center gap-5">

            <Link
              href="/faq"
              className="text-sm font-bold text-blue-600 hover:text-blue-700"
            >
              Visit the FAQ
            </Link>

            <span className="text-slate-300">•</span>

            <Link
              href="/contact"
              className="text-sm font-bold text-blue-600 hover:text-blue-700"
            >
              Talk to Intellisia
            </Link>

          </div>

        </div>

      </section>

    </main>
  );
}