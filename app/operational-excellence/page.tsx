
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Activity,
  BarChart3,
  Check,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  Clock3,
  Layers3,
  ListChecks,
  Network,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
  Workflow,
  Zap,
  Building2,
  RefreshCw,
  Gauge,
  FileCheck2,
} from "lucide-react";
import { CTA } from "@/components/CTA";

const SITE_URL = "https://resources.qrbuddy.in";
const PAGE_URL = `${SITE_URL}/operational-excellence`;

export const metadata: Metadata = {
  title: "Operational Excellence Software & Platform | Qrbuddy",
  description:
    "Transform operational complexity into measurable execution with Qrbuddy. Connect workflows, SOPs, service requests, asset management, audits and compliance in one operations platform.",
  keywords: [
    "operational excellence software",
    "operational excellence platform",
    "operations management software",
    "digital operations platform",
    "business process management software",
    "workflow management software",
    "SOP management software",
    "service request management software",
    "asset management software",
    "audit management software",
    "compliance management software",
    "operational efficiency software",
    "Qrbuddy",
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: "Operational Excellence Software | Qrbuddy",
    description:
      "Bring workflows, people, assets, SOPs and operational performance together with Qrbuddy's connected operations platform.",
    url: PAGE_URL,
    siteName: "Qrbuddy",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Operational Excellence Software | Qrbuddy",
    description:
      "Simplify operations, strengthen SOPs and create measurable execution with Qrbuddy.",
  },
};

const pillars = [
  {
    icon: Workflow,
    number: "01",
    title: "Standardise",
    description:
      "Establish consistent ways of working with structured workflows, digital SOPs, checklists and clearly defined processes.",
    detail: "Build consistency into everyday work",
  },
  {
    icon: Users,
    number: "02",
    title: "Assign",
    description:
      "Give every task, request and exception a clear owner. Connect responsibilities with the right departments and teams.",
    detail: "Make ownership visible",
  },
  {
    icon: Zap,
    number: "03",
    title: "Execute",
    description:
      "Move work forward through structured, time-bound workflows with SLA, TAT, status tracking and escalation visibility.",
    detail: "Turn processes into action",
  },
  {
    icon: ShieldCheck,
    number: "04",
    title: "Verify",
    description:
      "Capture evidence, checks, approvals and completion records to create a more accountable execution process.",
    detail: "Make execution verifiable",
  },
  {
    icon: BarChart3,
    number: "05",
    title: "Improve",
    description:
      "Use operational information to identify recurring problems, bottlenecks, process gaps and opportunities for improvement.",
    detail: "Make better operational decisions",
  },
];

const capabilities = [
  {
    icon: Workflow,
    number: "01",
    title: "Workflow Management",
    description:
      "Organise recurring and ad-hoc activities into structured workflows with defined responsibilities, stages and progress tracking.",
    label: "Connected processes",
  },
  {
    icon: ListChecks,
    number: "02",
    title: "SOP & Checklist Management",
    description:
      "Turn documented procedures into executable digital checklists and workflows that teams can follow, complete and verify.",
    label: "Consistent execution",
  },
  {
    icon: Activity,
    number: "03",
    title: "Service Request Management",
    description:
      "Capture service requests, complaints, tasks and operational exceptions, then route them to the appropriate owner.",
    label: "Centralised requests",
  },
  {
    icon: Layers3,
    number: "04",
    title: "Asset Management",
    description:
      "Maintain visibility across assets, maintenance activities, inspections, ownership and lifecycle-related processes.",
    label: "Asset visibility",
  },
  {
    icon: FileCheck2,
    number: "05",
    title: "Audit & Compliance Management",
    description:
      "Coordinate audits, findings, corrective actions, evidence, renewals and compliance-related activities.",
    label: "Accountable processes",
  },
  {
    icon: Users,
    number: "06",
    title: "Feedback & Experience Management",
    description:
      "Capture feedback, understand service issues and turn experience signals into actionable improvement opportunities.",
    label: "Continuous improvement",
  },
];

const outcomes = [
  {
    icon: Target,
    title: "Clear Ownership",
    description:
      "Make responsibilities and task ownership visible across teams and departments.",
  },
  {
    icon: Workflow,
    title: "Standardised Execution",
    description:
      "Bring consistency to recurring tasks, operational processes and everyday activities.",
  },
  {
    icon: Clock3,
    title: "Timely Follow-ups",
    description:
      "Monitor turnaround times, pending work and service commitments more effectively.",
  },
  {
    icon: ShieldCheck,
    title: "Stronger Accountability",
    description:
      "Maintain traceable records of activities, checks, approvals and completed work.",
  },
  {
    icon: BarChart3,
    title: "Better Visibility",
    description:
      "Understand operational progress, recurring issues and areas that need attention.",
  },
  {
    icon: RefreshCw,
    title: "Continuous Improvement",
    description:
      "Use operational insights to improve processes and strengthen execution over time.",
  },
];

const operatingPrinciples = [
  {
    title: "Ownership",
    description: "Every activity has a clearly identified responsible owner.",
  },
  {
    title: "SLA & TAT",
    description: "Make deadlines, turnaround times and service commitments visible.",
  },
  {
    title: "Evidence",
    description: "Record checks, actions, approvals and completion proof.",
  },
  {
    title: "Escalation",
    description: "Bring delayed tasks and operational exceptions to attention.",
  },
  {
    title: "Analytics",
    description: "Identify patterns, performance gaps and recurring issues.",
  },
  {
    title: "Improvement",
    description: "Translate operational information into meaningful action.",
  },
];

const challenges = [
  "Work gets lost between departments",
  "Managers spend time chasing updates",
  "SOPs exist but are not consistently followed",
  "Operational evidence is scattered",
  "Recurring issues are difficult to identify",
  "Performance is difficult to measure",
];

const faqs = [
  {
    question: "What is operational excellence?",
    answer:
      "Operational excellence is an approach to improving how an organisation works by creating consistent processes, clear responsibilities, effective execution and continuous improvement. It focuses on making everyday operations more reliable, visible and accountable.",
  },
  {
    question: "What is operational excellence software?",
    answer:
      "Operational excellence software helps organisations structure, manage and monitor their operational processes. It can connect workflows, SOPs, service requests, assets, audits, compliance activities and performance information in one digital environment.",
  },
  {
    question: "How does Qrbuddy support operational excellence?",
    answer:
      "Qrbuddy provides a connected operational platform that brings workflows, people, service requests, SOPs, checklists, assets, audits, compliance and feedback together. It helps organisations establish ownership, monitor execution and improve operational visibility.",
  },
  {
    question: "Can Qrbuddy help standardise SOPs and daily operations?",
    answer:
      "Yes. Qrbuddy supports SOP and checklist management, helping organisations translate documented procedures into structured digital activities that teams can follow and complete.",
  },
  {
    question: "How can organisations improve operational accountability?",
    answer:
      "Organisations can improve accountability by assigning clear ownership, defining responsibilities, monitoring task progress, recording evidence and establishing escalation processes. Qrbuddy brings these elements into a connected operational environment.",
  },
  {
    question: "Is Qrbuddy suitable for different industries?",
    answer:
      "Qrbuddy is designed for organisations across different industries and operating environments. Its connected modules support workflows, service activities, assets, audits, compliance and operational processes across departments.",
  },
  {
    question: "How is operational excellence different from workflow management?",
    answer:
      "Workflow management focuses on structuring and coordinating specific processes. Operational excellence is broader: it includes process consistency, accountability, execution, performance visibility and continuous improvement across the organisation.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: SITE_URL,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Operational Excellence",
      item: PAGE_URL,
    },
  ],
};

function Eyebrow({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#155DFC]/15 bg-[#155DFC]/[0.055] px-4 py-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#155DFC]">
      <span className="h-1.5 w-1.5 rounded-full bg-[#155DFC]" />
      {children}
    </div>
  );
}

function SectionTitle({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: React.ReactNode;
  description: string;
}) {
  return (
    <div className="mx-auto max-w-[780px] text-center">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="text-[clamp(32px,4.5vw,54px)] font-bold leading-[1.1] tracking-[-0.045em] text-[#101B32]">
        {title}
      </h2>
      <p className="mx-auto mt-5 max-w-[680px] text-[15px] leading-[1.9] text-slate-500 sm:text-[17px]">
        {description}
      </p>
    </div>
  );
}

function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[570px]">
      <div className="absolute -inset-10 rounded-full bg-[#155DFC]/10 blur-[90px]" />

      <div className="relative rounded-[28px] border border-white bg-white p-3 shadow-[0_35px_100px_-35px_rgba(21,93,252,0.30)] sm:p-5">
        <div className="flex items-center justify-between border-b border-slate-100 px-2 pb-4">
          <div>
            <p className="text-sm font-bold text-[#101B32]">
              Operational Overview
            </p>
            <p className="mt-1 text-[11px] text-slate-400">
              Connected operational workspace
            </p>
          </div>
          <div className="flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1.5 text-[10px] font-semibold text-[#155DFC]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#155DFC]" />
            Platform overview
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 py-4 sm:gap-3">
          {[
            { label: "Workflows", value: "Structured" },
            { label: "Ownership", value: "Assigned" },
            { label: "Execution", value: "Tracked" },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-slate-100 bg-[#F7F9FD] p-3 sm:p-4"
            >
              <p className="text-[10px] text-slate-400 sm:text-xs">
                {item.label}
              </p>
              <p className="mt-3 text-sm font-bold text-[#155DFC] sm:text-base">
                {item.value}
              </p>
            </div>
          ))}
        </div>

        <div className="rounded-2xl border border-slate-100 p-4">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-[#101B32]">
                The operating model
              </p>
              <p className="mt-1 text-[10px] text-slate-400">
                From process definition to improvement
              </p>
            </div>
            <Layers3 size={19} className="text-[#155DFC]" />
          </div>

          <div className="space-y-3">
            {[
              {
                name: "Standardise",
                description: "SOPs and workflows",
                icon: Workflow,
                width: "100%",
              },
              {
                name: "Assign",
                description: "People and ownership",
                icon: Users,
                width: "88%",
              },
              {
                name: "Execute",
                description: "Tasks and activities",
                icon: Zap,
                width: "76%",
              },
              {
                name: "Verify",
                description: "Evidence and checks",
                icon: ShieldCheck,
                width: "64%",
              },
              {
                name: "Improve",
                description: "Insights and action",
                icon: BarChart3,
                width: "52%",
              },
            ].map((item) => (
              <div key={item.name} className="flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#155DFC]/[0.08] text-[#155DFC]">
                  <item.icon size={16} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-xs font-bold text-slate-700">
                      {item.name}
                    </p>
                    <p className="hidden text-[10px] text-slate-400 sm:block">
                      {item.description}
                    </p>
                  </div>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#155DFC] to-[#60A5FA]"
                      style={{ width: item.width }}
                    />
                  </div>
                </div>
                <CheckCircle2
                  size={16}
                  className="shrink-0 text-emerald-500"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="mt-3 flex items-center gap-3 rounded-2xl bg-[#101B32] p-4 text-white">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-blue-300">
            <Activity size={19} />
          </div>
          <div>
            <p className="text-xs font-bold">One connected operating layer</p>
            <p className="mt-1 text-[10px] text-white/55">
              People · Processes · Performance
            </p>
          </div>
          <ArrowUpRight size={18} className="ml-auto text-blue-200" />
        </div>
      </div>

      <div className="absolute -right-3 top-16 hidden rounded-2xl border border-white bg-white p-3 shadow-xl sm:block sm:-right-8">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-[#155DFC]">
            <CheckCircle2 size={18} />
          </div>
          <div>
            <p className="text-[11px] font-bold text-slate-800">
              Clear accountability
            </p>
            <p className="text-[10px] text-slate-400">
              Ownership and verification
            </p>
          </div>
        </div>
      </div>

      <div className="absolute -bottom-5 -left-3 hidden rounded-2xl border border-white bg-white p-3 shadow-xl sm:block sm:-left-8">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-[#155DFC]">
            <Gauge size={18} />
          </div>
          <div>
            <p className="text-[11px] font-bold text-slate-800">
              Operational visibility
            </p>
            <p className="text-[10px] text-slate-400">
              Track progress and performance
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function OperationalExcellencePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c"),
        }}
      />

      <main className="overflow-hidden bg-white text-[#101B32]">

        {/* HERO */}
        <section className="relative isolate overflow-hidden bg-[#F5F8FF]">
          <div className="absolute inset-0 -z-10">
            <div className="absolute -left-40 -top-24 h-[500px] w-[500px] rounded-full bg-[#155DFC]/10 blur-[110px]" />
            <div className="absolute -right-40 bottom-0 h-[500px] w-[500px] rounded-full bg-[#60A5FA]/15 blur-[110px]" />
            <div
              className="absolute inset-0 opacity-[0.35]"
              style={{
                backgroundImage:
                  "radial-gradient(#8BA6D9 0.7px, transparent 0.7px)",
                backgroundSize: "25px 25px",
              }}
            />
          </div>

          <div className="relative mx-auto grid w-[calc(100%-32px)] max-w-[1280px] items-center gap-16 pb-24 pt-12 sm:w-[calc(100%-48px)] lg:grid-cols-[1.02fr_0.98fr] lg:gap-10 lg:pb-32 lg:pt-20">
            <div className="relative z-10">
              {/* <div className="mb-7 flex flex-wrap items-center gap-2 text-xs font-medium text-slate-400">
                <Link href="/" className="transition hover:text-[#155DFC]">
                  Home
                </Link>
                <ChevronRight size={13} />
                <span className="text-[#101B32]">
                  Operational Excellence
                </span>
              </div> */}

              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#155DFC]/15 bg-white/80 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.15em] text-[#155DFC] shadow-sm">
                <Sparkles size={14} />
                The Qrbuddy Operating Layer
              </div>

              <h1 className="max-w-[700px] text-[clamp(42px,5.5vw,70px)] font-bold leading-[1.06] tracking-[-0.055em] text-[#101B32]">
                Turn operational complexity into{" "}
                <span className="bg-gradient-to-r from-[#155DFC] via-[#3980FF] to-[#60A5FA] bg-clip-text text-transparent">
                  measurable execution.
                </span>
              </h1>

              <p className="mt-7 max-w-[620px] text-[16px] leading-[1.9] text-slate-600 sm:text-[18px]">
                Bring your people, processes, workflows, assets and
                operational activities together with Qrbuddy. Create
                structured ways of working, strengthen accountability and
                gain better visibility into how your organisation operates.
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/contact"
                  className="group inline-flex items-center justify-center gap-3 rounded-xl bg-[#155DFC] px-7 py-4 text-sm font-bold text-white shadow-[0_12px_30px_-12px_rgba(21,93,252,0.6)] transition duration-300 hover:-translate-y-1 hover:bg-[#104BCB]"
                >
                  Request a Walkthrough
                  <ArrowRight
                    size={17}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>

                <Link
                  href="/"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white/90 px-7 py-4 text-sm font-bold text-[#101B32] transition hover:-translate-y-1 hover:border-[#155DFC]/40 hover:text-[#155DFC]"
                >
                  Explore Qrbuddy
                  <ArrowUpRight size={16} />
                </Link>
              </div>

              <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-slate-200/80 pt-7 text-xs font-semibold text-slate-500">
                {[
                  "Connected workflows",
                  "Clear accountability",
                  "Measurable execution",
                ].map((item) => (
                  <span key={item} className="flex items-center gap-2">
                    <CheckCircle2 size={15} className="text-[#155DFC]" />
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="relative px-2 py-5 sm:px-7 lg:px-0">
              <HeroVisual />
            </div>
          </div>

          <div className="relative border-t border-[#155DFC]/10 bg-white/70">
            <div className="mx-auto grid max-w-[1240px] grid-cols-2 gap-5 px-5 py-7 sm:grid-cols-4 sm:px-8">
              {[
                ["PEOPLE", "Clear responsibilities"],
                ["PROCESSES", "Structured workflows"],
                ["EXECUTION", "Traceable activities"],
                ["PERFORMANCE", "Operational visibility"],
              ].map(([label, value]) => (
                <div key={label} className="text-center sm:text-left">
                  <p className="text-[10px] font-bold tracking-[0.16em] text-[#155DFC]">
                    {label}
                  </p>
                  <p className="mt-1.5 text-sm font-semibold text-[#101B32]">
                    {value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* OPERATIONAL CHALLENGE */}
        <section className="px-5 py-24 sm:px-8 lg:py-32">
          <div className="mx-auto grid max-w-[1280px] items-center gap-14 lg:grid-cols-[0.95fr_1.05fr]">
            <div>
              <Eyebrow>The operational challenge</Eyebrow>

              <h2 className="text-[clamp(34px,4vw,52px)] font-bold leading-[1.1] tracking-[-0.045em] text-[#101B32]">
                Your teams are busy. Your operations should still be{" "}
                <span className="text-[#155DFC]">visible.</span>
              </h2>

              <p className="mt-6 text-[15px] leading-[1.9] text-slate-500 sm:text-base">
                As organisations grow, requests, recurring tasks, SOPs,
                maintenance, audits, compliance and feedback often become
                distributed across spreadsheets, messages, emails and
                disconnected systems.
              </p>

              <p className="mt-4 text-[15px] leading-[1.9] text-slate-500 sm:text-base">
                This fragmentation makes it difficult to understand who owns
                a task, whether it is progressing and what needs attention.
                Managers can end up spending more time chasing updates than
                improving operations.
              </p>

              <div className="mt-8 flex items-center gap-3 border-l-[3px] border-[#155DFC] bg-[#F5F8FF] p-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#155DFC]/10 text-[#155DFC]">
                  <Target size={20} />
                </div>
                <p className="text-sm font-semibold leading-6 text-[#101B32]">
                  The challenge is not simply getting work done. It is making
                  execution consistent, visible and accountable.
                </p>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-[28px] border border-slate-100 bg-[#F6F8FC] p-5 sm:p-8">
              <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#155DFC]/[0.07] blur-[60px]" />

              <div className="relative mb-6 flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-[#101B32]">
                    Common operational gaps
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    Where disconnected processes create friction
                  </p>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#155DFC] shadow-sm">
                  <Activity size={19} />
                </div>
              </div>

              <div className="relative grid gap-3">
                {challenges.map((item, index) => (
                  <div
                    key={item}
                    className="group flex items-center gap-4 rounded-2xl border border-slate-100 bg-white p-4 transition duration-300 hover:-translate-x-1 hover:border-[#155DFC]/20 hover:shadow-md"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-red-50 text-sm font-bold text-red-400">
                      0{index + 1}
                    </span>
                    <p className="text-sm font-semibold text-slate-700">
                      {item}
                    </p>
                    <ArrowUpRight
                      size={16}
                      className="ml-auto shrink-0 text-slate-300 transition group-hover:text-[#155DFC]"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* PILLARS */}
        <section className="relative overflow-hidden bg-[#F5F8FF] px-5 py-24 sm:px-8 lg:py-32">
          <div className="absolute -right-40 top-0 h-[450px] w-[450px] rounded-full bg-[#155DFC]/[0.07] blur-[100px]" />

          <div className="relative mx-auto max-w-[1240px]">
            <SectionTitle
              eyebrow="THE OPERATIONAL EXCELLENCE FRAMEWORK"
              title={
                <>
                  Five pillars. One connected approach to{" "}
                  <span className="text-[#155DFC]">better execution.</span>
                </>
              }
              description="Operational excellence requires more than isolated tools. Qrbuddy brings together the essential building blocks for structuring work, assigning ownership, monitoring execution and continuously improving."
            />

            <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {pillars.map((item) => (
                <div
                  key={item.number}
                  className="group relative overflow-hidden rounded-[24px] border border-white bg-white p-6 shadow-[0_10px_35px_-25px_rgba(16,40,90,0.25)] transition duration-300 hover:-translate-y-2 hover:border-[#155DFC]/25 hover:shadow-[0_24px_55px_-28px_rgba(21,93,252,0.25)]"
                >
                  <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-[#155DFC]/[0.04] transition duration-500 group-hover:scale-150" />

                  <div className="relative flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#155DFC]/[0.08] text-[#155DFC] transition duration-300 group-hover:bg-[#155DFC] group-hover:text-white">
                      <item.icon size={22} />
                    </div>
                    <span className="text-xs font-bold text-slate-300">
                      {item.number}
                    </span>
                  </div>

                  <h3 className="relative mt-8 text-xl font-bold text-[#101B32]">
                    {item.title}
                  </h3>

                  <p className="relative mt-3 text-sm leading-7 text-slate-500">
                    {item.description}
                  </p>

                  <div className="relative mt-7 border-t border-slate-100 pt-4">
                    <p className="text-[10px] font-bold uppercase leading-5 tracking-[0.08em] text-[#155DFC]">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PLATFORM CAPABILITIES */}
        <section className="px-5 py-24 sm:px-8 lg:py-32">
          <div className="mx-auto max-w-[1280px]">
            <div className="flex flex-col justify-between gap-7 lg:flex-row lg:items-end">
              <div className="max-w-[720px]">
                <Eyebrow>One connected platform</Eyebrow>
                <h2 className="text-[clamp(34px,4vw,52px)] font-bold leading-[1.1] tracking-[-0.045em] text-[#101B32]">
                  Everything your operations need to{" "}
                  <span className="text-[#155DFC]">work together.</span>
                </h2>
              </div>
              <p className="max-w-[430px] text-[15px] leading-8 text-slate-500">
                Bring operational capabilities together on a shared
                foundation instead of managing every department in isolation.
              </p>
            </div>

            <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {capabilities.map((item) => (
                <div
                  key={item.number}
                  className="group relative overflow-hidden rounded-[24px] border border-slate-100 bg-white p-7 transition duration-300 hover:-translate-y-1.5 hover:border-[#155DFC]/25 hover:shadow-[0_25px_65px_-35px_rgba(21,93,252,0.28)]"
                >
                  <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#155DFC]/[0.035] transition duration-500 group-hover:scale-150" />

                  <div className="relative flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#155DFC]/[0.08] text-[#155DFC] transition group-hover:bg-[#155DFC] group-hover:text-white">
                      <item.icon size={21} />
                    </div>
                    <span className="text-xs font-bold text-slate-300">
                      {item.number}
                    </span>
                  </div>

                  <h3 className="relative mt-7 text-xl font-bold tracking-tight text-[#101B32]">
                    {item.title}
                  </h3>

                  <p className="relative mt-3 text-sm leading-7 text-slate-500">
                    {item.description}
                  </p>

                  <div className="relative mt-7 flex items-center justify-between border-t border-slate-100 pt-5">
                    <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#155DFC]">
                      {item.label}
                    </span>
                    <ArrowUpRight
                      size={17}
                      className="text-slate-300 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#155DFC]"
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-col items-center justify-between gap-5 rounded-[24px] bg-[#101B32] p-7 text-white sm:flex-row sm:p-9">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-300">
                  The Qrbuddy advantage
                </p>
                <h3 className="mt-2 text-xl font-bold sm:text-2xl">
                  Connected capabilities. A shared operational foundation.
                </h3>
              </div>
              <Link
                href="/"
                className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-[#155DFC] transition hover:-translate-y-1 hover:bg-blue-50"
              >
                Explore the platform <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>

        {/* COMMON FOUNDATION */}
        <section className="bg-[#F5F8FF] px-5 py-24 sm:px-8 lg:py-32">
          <div className="mx-auto grid max-w-[1280px] items-center gap-14 lg:grid-cols-[0.85fr_1.15fr]">
            <div>
              <Eyebrow>One operating model</Eyebrow>

              <h2 className="text-[clamp(34px,4vw,50px)] font-bold leading-[1.1] tracking-[-0.045em] text-[#101B32]">
                Different workflows.{" "}
                <span className="text-[#155DFC]">
                  One way to manage them.
                </span>
              </h2>

              <p className="mt-6 text-[15px] leading-[1.9] text-slate-500 sm:text-base">
                Different departments have different responsibilities and
                processes. But the fundamentals of effective execution remain
                consistent: ownership, deadlines, evidence, escalation and
                improvement.
              </p>

              <p className="mt-4 text-[15px] leading-[1.9] text-slate-500 sm:text-base">
                Qrbuddy helps organisations establish a common operational
                foundation while allowing individual workflows to reflect
                their actual requirements.
              </p>

              <Link
                href="/#modules"
                className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-[#155DFC] transition hover:gap-3"
              >
                Explore Qrbuddy modules <ArrowRight size={17} />
              </Link>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {operatingPrinciples.map((item, index) => (
                <div
                  key={item.title}
                  className="group rounded-[20px] border border-white bg-white p-5 shadow-[0_8px_30px_-25px_rgba(16,40,90,0.25)] transition duration-300 hover:-translate-y-1 hover:border-[#155DFC]/20 hover:shadow-lg"
                >
                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#155DFC]/[0.08] text-[#155DFC] transition group-hover:bg-[#155DFC] group-hover:text-white">
                      <Check size={17} />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold tracking-[0.12em] text-[#155DFC]">
                        0{index + 1}
                      </p>
                      <h3 className="mt-1 text-base font-bold text-[#101B32]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-xs leading-6 text-slate-500">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* OUTCOMES */}
        <section className="relative overflow-hidden bg-[#0B1730] px-5 py-24 text-white sm:px-8 lg:py-32">
          <div className="absolute -right-48 -top-40 h-[550px] w-[550px] rounded-full bg-[#155DFC]/20 blur-[110px]" />
          <div className="absolute -bottom-48 -left-40 h-[450px] w-[450px] rounded-full bg-[#3980FF]/10 blur-[100px]" />

          <div className="relative mx-auto max-w-[1280px]">
            <div className="grid items-end gap-10 lg:grid-cols-[1fr_0.8fr]">
              <div>
                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-[11px] font-bold uppercase tracking-[0.16em] text-blue-300">
                  <Sparkles size={14} />
                  The outcome
                </div>
                <h2 className="max-w-[690px] text-[clamp(35px,4.5vw,56px)] font-bold leading-[1.1] tracking-[-0.045em]">
                  Move from person-dependent operations to{" "}
                  <span className="text-[#72A8FF]">
                    process-driven execution.
                  </span>
                </h2>
              </div>

              <p className="max-w-[460px] text-[15px] leading-8 text-slate-400">
                Operational excellence is about creating a reliable way to get
                work done, understand execution and continuously improve how
                teams operate.
              </p>
            </div>

            <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {outcomes.map((item, index) => (
                <div
                  key={item.title}
                  className="group rounded-[22px] border border-white/10 bg-white/[0.045] p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-400/40 hover:bg-white/[0.075]"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#155DFC]/20 text-[#80AEFF]">
                      <item.icon size={21} />
                    </div>
                    <span className="text-xs font-bold text-white/25">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-7 text-lg font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-400">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* INDUSTRIES */}
        <section className="px-5 py-24 sm:px-8 lg:py-28">
          <div className="mx-auto max-w-[900px] text-center">
            <Eyebrow>Built for different operating environments</Eyebrow>

            <h2 className="text-[clamp(32px,4vw,50px)] font-bold leading-[1.1] tracking-[-0.045em] text-[#101B32]">
              Your industry may be different. Your operational priorities are{" "}
              <span className="text-[#155DFC]">connected.</span>
            </h2>

            <p className="mx-auto mt-6 max-w-[730px] text-[15px] leading-[1.9] text-slate-500 sm:text-base">
              From healthcare and manufacturing to hospitality, education,
              facilities and corporate environments, organisations need
              structured ways to manage people, processes, assets and
              accountability. Qrbuddy adapts to different operating
              environments while maintaining a connected approach to
              execution.
            </p>

            <Link
              href="/#industries"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#155DFC] px-6 py-3.5 text-sm font-bold text-white shadow-[0_10px_25px_-12px_rgba(21,93,252,0.6)] transition hover:-translate-y-1 hover:bg-[#104BCB]"
            >
              Explore Industries <ArrowRight size={16} />
            </Link>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-[#F5F8FF] px-5 py-24 sm:px-8 lg:py-32">
          <div className="mx-auto grid max-w-[1280px] gap-14 lg:grid-cols-[0.75fr_1.25fr]">
            <div>
              <Eyebrow>Frequently asked questions</Eyebrow>

              <h2 className="text-[clamp(32px,4vw,48px)] font-bold leading-[1.1] tracking-[-0.045em] text-[#101B32]">
                Understanding operational excellence.
              </h2>

              <p className="mt-6 text-[15px] leading-8 text-slate-500">
                Explore common questions about operational excellence,
                operations management software and how Qrbuddy helps
                organisations improve execution.
              </p>

              <div className="mt-8 rounded-2xl border border-[#155DFC]/10 bg-white p-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#155DFC]/[0.08] text-[#155DFC]">
                    <MessageSquareIcon />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#101B32]">
                      Need more information?
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Speak with the Qrbuddy team.
                    </p>
                  </div>
                </div>
                <Link
                  href="/contact"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#155DFC]"
                >
                  Contact us <ArrowUpRight size={16} />
                </Link>
              </div>
            </div>

            <div className="divide-y divide-[#DCE6F5] border-y border-[#DCE6F5]">
              {faqs.map((faq, index) => (
                <details key={faq.question} className="group py-6">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-5 marker:hidden">
                    <span className="flex gap-4 text-[15px] font-bold leading-6 text-[#101B32] sm:text-base">
                      <span className="pt-0.5 text-xs font-bold text-[#155DFC]">
                        0{index + 1}
                      </span>
                      {faq.question}
                    </span>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-[#155DFC] transition duration-300 group-open:rotate-45 group-open:bg-[#155DFC] group-open:text-white">
                      <span className="text-xl leading-none">+</span>
                    </span>
                  </summary>

                  <p className="mt-5 pl-9 text-sm leading-8 text-slate-500">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        {/* <section className="px-5 py-24 sm:px-8 lg:py-32">
          <div className="relative mx-auto max-w-[1240px] overflow-hidden rounded-[32px] bg-[#101B32] px-7 py-16 text-center sm:px-12 sm:py-20">
            <div className="absolute -left-24 -top-32 h-96 w-96 rounded-full bg-[#155DFC]/30 blur-[100px]" />
            <div className="absolute -bottom-40 -right-20 h-96 w-96 rounded-full bg-[#3980FF]/20 blur-[100px]" />
            <div
              className="absolute inset-0 opacity-[0.12]"
              style={{
                backgroundImage:
                  "radial-gradient(#ffffff 0.7px, transparent 0.7px)",
                backgroundSize: "23px 23px",
              }}
            />

            <div className="relative mx-auto max-w-[800px]">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-blue-300">
                <Zap size={25} />
              </div>

              <p className="mt-7 text-[11px] font-bold uppercase tracking-[0.2em] text-blue-300">
                Build a more connected operation
              </p>

              <h2 className="mt-5 text-[clamp(34px,4.5vw,54px)] font-bold leading-[1.1] tracking-[-0.045em] text-white">
                Simplify operations. Strengthen accountability. Deliver
                measurable execution.
              </h2>

              <p className="mx-auto mt-6 max-w-[650px] text-[15px] leading-8 text-white/60 sm:text-base">
                Discover how Qrbuddy can help your organisation connect
                workflows, standardise processes and gain better visibility
                into everyday operations.
              </p>

              <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
                <Link
                  href="/contact"
                  className="group inline-flex items-center justify-center gap-3 rounded-xl bg-[#155DFC] px-8 py-4 text-sm font-bold text-white shadow-[0_12px_30px_-12px_rgba(21,93,252,0.75)] transition hover:-translate-y-1 hover:bg-[#3478FF]"
                >
                  Request a Walkthrough
                  <ArrowRight
                    size={17}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>

                <Link
                  href="/"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 px-8 py-4 text-sm font-bold text-white transition hover:bg-white/10"
                >
                  Explore Qrbuddy <ArrowUpRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </section> */}

        <CTA />
      </main>
    </>
  );
}

function MessageSquareIcon() {
  return <Network size={19} />;
}
