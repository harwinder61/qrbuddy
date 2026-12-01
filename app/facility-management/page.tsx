
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Activity,
  BarChart3,
  Building2,
  Check,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  Clock3,
  FileCheck2,
  Gauge,
  Layers3,
  MapPin,
  PackageCheck,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Users,
  Workflow,
  Wrench,
  Zap,
  Target,
} from "lucide-react";
import { CTA } from "@/components/CTA";

const SITE_URL = "https://resources.qrbuddy.in";
const PAGE_URL = `${SITE_URL}/facility-management`;

export const metadata: Metadata = {
  title: "Facility Management Software | Maintenance & Operations | Qrbuddy",
  description:
    "Manage facility operations with Qrbuddy. Centralise maintenance requests, asset management, inspections, digital checklists, service workflows, audits and compliance in one connected platform.",
  keywords: [
    "facility management software",
    "facility management system",
    "facility operations management software",
    "facility maintenance management software",
    "building maintenance management software",
    "preventive maintenance software",
    "facility service request management",
    "facility asset management software",
    "maintenance request management software",
    "facility inspection checklist software",
    "facility audit management software",
    "digital facility management",
    "work order management software",
    "Qrbuddy",
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: "Facility Management Software | Qrbuddy",
    description:
      "Connect facility requests, maintenance activities, assets, inspections and compliance with Qrbuddy's digital facility management platform.",
    url: PAGE_URL,
    siteName: "Qrbuddy",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Facility Management Software | Qrbuddy",
    description:
      "Simplify facility operations, coordinate maintenance and improve operational visibility with Qrbuddy.",
  },
};

const capabilities = [
  {
    icon: HeadsetIcon,
    number: "01",
    title: "Facility Service Requests",
    description:
      "Centralise maintenance complaints, service requests and facility-related issues. Route each request to the appropriate team and monitor progress through resolution.",
    points: [
      "Centralised request capture",
      "Task assignment and ownership",
      "Status and turnaround tracking",
      "Escalation and closure visibility",
    ],
    tag: "Request management",
  },
  {
    icon: PackageCheck,
    number: "02",
    title: "Asset & Equipment Management",
    description:
      "Maintain visibility across facility assets, equipment, locations, ownership and maintenance activities through a structured digital asset record.",
    points: [
      "Centralised asset register",
      "Location and ownership mapping",
      "Maintenance history",
      "Warranty and service contract tracking",
    ],
    tag: "Asset visibility",
  },
  {
    icon: Wrench,
    number: "03",
    title: "Maintenance Management",
    description:
      "Coordinate preventive maintenance, breakdown reporting and corrective activities with clear responsibilities, schedules and service records.",
    points: [
      "Preventive maintenance schedules",
      "Breakdown and repair requests",
      "Maintenance task assignment",
      "Service activity history",
    ],
    tag: "Maintenance coordination",
  },
  {
    icon: ClipboardCheck,
    number: "04",
    title: "Inspections & Digital Checklists",
    description:
      "Digitise routine facility inspections, housekeeping checks, safety checks and operational SOPs with assigned activities and completion records.",
    points: [
      "Digital inspection checklists",
      "Recurring task scheduling",
      "Evidence and observation capture",
      "Completion and adherence tracking",
    ],
    tag: "Standardised inspections",
  },
  {
    icon: ShieldCheck,
    number: "05",
    title: "Audit & Compliance Management",
    description:
      "Organise facility-related audits, compliance activities, findings, corrective actions, due dates and supporting documentation.",
    points: [
      "Audit plans and checklists",
      "Compliance calendars",
      "Corrective action tracking",
      "Evidence and audit history",
    ],
    tag: "Compliance visibility",
  },
  {
    icon: Users,
    number: "06",
    title: "Team & Vendor Coordination",
    description:
      "Bring facility teams, service personnel and operational stakeholders into a more structured process for assigning work and following up on activities.",
    points: [
      "Defined task ownership",
      "Department-level coordination",
      "Service follow-ups",
      "Activity and closure records",
    ],
    tag: "Connected teams",
  },
];

const challenges = [
  {
    title: "Scattered maintenance requests",
    description:
      "Issues arrive through calls, messages and informal conversations, making follow-ups difficult.",
    icon: Wrench,
  },
  {
    title: "Limited asset visibility",
    description:
      "Asset information, locations, service history and responsibilities may be spread across records.",
    icon: PackageCheck,
  },
  {
    title: "Missed routine inspections",
    description:
      "Recurring checks and facility SOPs can be difficult to monitor consistently.",
    icon: ClipboardCheck,
  },
  {
    title: "Unclear task ownership",
    description:
      "Without defined responsibilities, facility requests can remain pending between teams.",
    icon: Users,
  },
  {
    title: "Delayed issue resolution",
    description:
      "Managers may struggle to identify overdue activities and requests that need escalation.",
    icon: Clock3,
  },
  {
    title: "Fragmented compliance records",
    description:
      "Inspection evidence, audit observations and corrective actions can become difficult to retrieve.",
    icon: FileCheck2,
  },
];

const workflow = [
  {
    number: "01",
    title: "Capture",
    description:
      "Record facility requests, maintenance issues, inspections and operational activities.",
    icon: ClipboardCheck,
  },
  {
    number: "02",
    title: "Assign",
    description:
      "Route each activity to the appropriate team or responsible person.",
    icon: Users,
  },
  {
    number: "03",
    title: "Execute",
    description:
      "Complete the assigned work through structured tasks and checklists.",
    icon: Zap,
  },
  {
    number: "04",
    title: "Verify",
    description:
      "Record observations, evidence, updates and completion details.",
    icon: ShieldCheck,
  },
  {
    number: "05",
    title: "Improve",
    description:
      "Review operational information and identify opportunities for improvement.",
    icon: BarChart3,
  },
];

const outcomes = [
  {
    icon: EyeIcon,
    title: "Better Operational Visibility",
    description:
      "Understand the status of facility requests, maintenance activities and recurring tasks.",
  },
  {
    icon: Target,
    title: "Clear Task Ownership",
    description:
      "Make responsibilities visible across facility teams and departments.",
  },
  {
    icon: Clock3,
    title: "Structured Follow-ups",
    description:
      "Monitor pending activities, due dates, turnaround times and escalations.",
  },
  {
    icon: PackageCheck,
    title: "Improved Asset Records",
    description:
      "Maintain organised information about assets, locations and maintenance history.",
  },
  {
    icon: ShieldCheck,
    title: "Stronger Accountability",
    description:
      "Keep track of inspections, actions, observations and completion records.",
  },
  {
    icon: RefreshCw,
    title: "Continuous Improvement",
    description:
      "Use operational information to identify recurring issues and improve processes.",
  },
];

const faqs = [
  {
    question: "What is facility management software?",
    answer:
      "Facility management software is a digital system that helps organisations coordinate facility-related activities such as maintenance requests, asset records, inspections, service tasks, operational checklists and compliance activities. It provides a structured way to manage responsibilities and monitor execution.",
  },
  {
    question: "How does Qrbuddy support facility management?",
    answer:
      "Qrbuddy connects facility service requests, asset management, maintenance activities, digital checklists, audits and compliance workflows. It helps teams capture requests, assign responsibilities, track progress and maintain activity records within a connected operational platform.",
  },
  {
    question: "Can Qrbuddy manage facility maintenance requests?",
    answer:
      "Qrbuddy's Helpdesk Management and workflow capabilities can be used to centralise facility-related service requests, assign them to responsible teams, monitor their status and track actions through closure.",
  },
  {
    question: "Does Qrbuddy support preventive maintenance?",
    answer:
      "Qrbuddy's asset and checklist management capabilities support structured maintenance activities, recurring schedules, assigned tasks and maintenance records. The exact workflow can be configured around the organisation's operational requirements.",
  },
  {
    question: "Can facility inspections be managed digitally?",
    answer:
      "Yes. Qrbuddy's Checklist Management capability can help digitise recurring facility inspections, SOPs and operational checks. Teams can work through assigned checklists and maintain completion and evidence records.",
  },
  {
    question: "Can Qrbuddy help track facility assets?",
    answer:
      "Qrbuddy's Asset Management capability supports a centralised asset register, location and ownership mapping, maintenance activities, service history and physical verification processes.",
  },
  {
    question: "Is Qrbuddy suitable for multi-location facility operations?",
    answer:
      "Qrbuddy is designed for organisations with different teams, workflows and operating environments. Its connected operational modules can support structured activities across departments and locations, based on the organisation's configuration.",
  },
  {
    question: "Which industries can use Qrbuddy for facility operations?",
    answer:
      "Facility-related workflows can be relevant across healthcare, hospitality, education, manufacturing, corporate offices, commercial environments and other organisations that manage buildings, equipment, service requests and recurring operational activities.",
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
      name: "Facility Management",
      item: PAGE_URL,
    },
  ],
};

function HeadsetIcon({ size = 20 }: { size?: number }) {
  return <Activity size={size} />;
}

function EyeIcon({ size = 20 }: { size?: number }) {
  return <Gauge size={size} />;
}

function Eyebrow({ children }: { children: React.ReactNode }) {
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

function FacilityDashboard() {
  const tasks = [
    {
      title: "Maintenance request",
      subtitle: "Equipment inspection",
      status: "Assigned",
      color: "bg-blue-50 text-blue-600",
      icon: Wrench,
    },
    {
      title: "Facility inspection",
      subtitle: "Routine checklist",
      status: "In progress",
      color: "bg-amber-50 text-amber-600",
      icon: ClipboardCheck,
    },
    {
      title: "Asset verification",
      subtitle: "Equipment register",
      status: "Review",
      color: "bg-violet-50 text-violet-600",
      icon: PackageCheck,
    },
  ];

  return (
    <div className="relative mx-auto w-full max-w-[560px]">
      <div className="absolute -inset-10 rounded-full bg-[#155DFC]/10 blur-[90px]" />

      <div className="relative rounded-[28px] border border-white bg-white p-3 shadow-[0_35px_100px_-35px_rgba(21,93,252,0.30)] sm:p-5">
        <div className="flex items-center justify-between border-b border-slate-100 px-2 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#155DFC] text-white shadow-lg shadow-blue-200">
              <Building2 size={20} />
            </div>
            <div>
              <p className="text-sm font-bold text-[#101B32]">
                Facility Operations
              </p>
              <p className="mt-1 text-[10px] text-slate-400">
                Connected management workspace
              </p>
            </div>
          </div>
          <div className="rounded-full bg-emerald-50 px-3 py-1.5 text-[10px] font-semibold text-emerald-600">
            Operational overview
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 py-4 sm:gap-3">
          {[
            { label: "Requests", value: "Tracked", icon: ClipboardCheck },
            { label: "Assets", value: "Organised", icon: PackageCheck },
            { label: "Activities", value: "Assigned", icon: Users },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-slate-100 bg-[#F7F9FD] p-3 sm:p-4"
            >
              <item.icon size={17} className="text-[#155DFC]" />
              <p className="mt-3 text-[10px] text-slate-400 sm:text-xs">
                {item.label}
              </p>
              <p className="mt-1 text-xs font-bold text-[#101B32] sm:text-sm">
                {item.value}
              </p>
            </div>
          ))}
        </div>

        <div className="rounded-2xl border border-slate-100 p-4">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-[#101B32]">
                Facility activity
              </p>
              <p className="mt-1 text-[10px] text-slate-400">
                Illustrative operational task view
              </p>
            </div>
            <Activity size={18} className="text-[#155DFC]" />
          </div>

          <div className="space-y-3">
            {tasks.map((task) => (
              <div
                key={task.title}
                className="flex items-center gap-3 rounded-xl border border-slate-100 p-3"
              >
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${task.color}`}
                >
                  <task.icon size={17} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-bold text-slate-700">
                    {task.title}
                  </p>
                  <p className="mt-1 text-[10px] text-slate-400">
                    {task.subtitle}
                  </p>
                </div>
                <span className="shrink-0 rounded-full bg-[#F5F8FF] px-2.5 py-1 text-[9px] font-semibold text-[#155DFC]">
                  {task.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-3 rounded-2xl bg-[#101B32] p-4 text-white">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-blue-300">
              <Workflow size={19} />
            </div>
            <div>
              <p className="text-xs font-bold">
                Connected facility workflows
              </p>
              <p className="mt-1 text-[10px] text-white/55">
                Requests · Assets · Maintenance · Inspections
              </p>
            </div>
            <ArrowUpRight size={18} className="ml-auto text-blue-200" />
          </div>
        </div>
      </div>

      <div className="absolute -right-3 top-16 hidden rounded-2xl border border-white bg-white p-3 shadow-xl sm:block sm:-right-8">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-[#155DFC]">
            <CheckCircle2 size={18} />
          </div>
          <div>
            <p className="text-[11px] font-bold text-slate-800">
              Clear ownership
            </p>
            <p className="text-[10px] text-slate-400">
              Assigned activities
            </p>
          </div>
        </div>
      </div>

      <div className="absolute -bottom-5 -left-3 hidden rounded-2xl border border-white bg-white p-3 shadow-xl sm:block sm:-left-8">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-[#155DFC]">
            <ShieldCheck size={18} />
          </div>
          <div>
            <p className="text-[11px] font-bold text-slate-800">
              Traceable activities
            </p>
            <p className="text-[10px] text-slate-400">
              Evidence and records
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function FacilityManagementPage() {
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
                  Facility Management
                </span>
              </div> */}

              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#155DFC]/15 bg-white/80 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.15em] text-[#155DFC] shadow-sm">
                <Sparkles size={14} />
                Connected Facility Operations
              </div>

              <h1 className="max-w-[700px] text-[clamp(42px,5.5vw,70px)] font-bold leading-[1.06] tracking-[-0.055em] text-[#101B32]">
                Bring every facility operation into{" "}
                <span className="bg-gradient-to-r from-[#155DFC] via-[#3980FF] to-[#60A5FA] bg-clip-text text-transparent">
                  one connected workflow.
                </span>
              </h1>

              <p className="mt-7 max-w-[620px] text-[16px] leading-[1.9] text-slate-600 sm:text-[18px]">
                Simplify facility management with a connected platform for
                maintenance requests, assets, inspections, service activities
                and compliance. Give your teams a structured way to manage
                everyday facility operations with better visibility and
                accountability.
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
                  href="/#modules"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white/90 px-7 py-4 text-sm font-bold text-[#101B32] transition hover:-translate-y-1 hover:border-[#155DFC]/40 hover:text-[#155DFC]"
                >
                  Explore Platform
                  <ArrowUpRight size={16} />
                </Link>
              </div>

              <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-slate-200/80 pt-7 text-xs font-semibold text-slate-500">
                {[
                  "Maintenance coordination",
                  "Asset visibility",
                  "Operational accountability",
                ].map((item) => (
                  <span key={item} className="flex items-center gap-2">
                    <CheckCircle2 size={15} className="text-[#155DFC]" />
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="relative px-2 py-5 sm:px-7 lg:px-0">
              <FacilityDashboard />
            </div>
          </div>

          <div className="relative border-t border-[#155DFC]/10 bg-white/70">
            <div className="mx-auto grid max-w-[1280px] grid-cols-2 gap-5 px-5 py-7 sm:grid-cols-4 sm:px-8">
              {[
                ["REQUESTS", "Centralised service activities"],
                ["ASSETS", "Structured asset records"],
                ["MAINTENANCE", "Coordinated work"],
                ["INSPECTIONS", "Digital checklists"],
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

        {/* CHALLENGES */}
        <section className="px-5 py-24 sm:px-8 lg:py-32">
          <div className="mx-auto grid max-w-[1280px] items-center gap-14 lg:grid-cols-[0.95fr_1.05fr]">
            <div>
              <Eyebrow>The facility management challenge</Eyebrow>

              <h2 className="text-[clamp(34px,4vw,52px)] font-bold leading-[1.1] tracking-[-0.045em] text-[#101B32]">
                Facility operations should never depend on{" "}
                <span className="text-[#155DFC]">chasing updates.</span>
              </h2>

              <p className="mt-6 text-[15px] leading-[1.9] text-slate-500 sm:text-base">
                Facility teams manage a constant flow of service requests,
                maintenance activities, asset-related tasks, inspections and
                operational responsibilities. When these activities are
                spread across disconnected channels, it becomes harder to
                maintain visibility and coordinate execution.
              </p>

              <p className="mt-4 text-[15px] leading-[1.9] text-slate-500 sm:text-base">
                Qrbuddy helps bring these activities into a more structured
                operating environment, connecting requests, people, processes
                and records.
              </p>

              <div className="mt-8 flex items-center gap-3 border-l-[3px] border-[#155DFC] bg-[#F5F8FF] p-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#155DFC]/10 text-[#155DFC]">
                  <Target size={20} />
                </div>
                <p className="text-sm font-semibold leading-6 text-[#101B32]">
                  Move beyond scattered facility activities. Build a
                  consistent, traceable way to manage everyday work.
                </p>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-[28px] border border-slate-100 bg-[#F6F8FC] p-5 sm:p-8">
              <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#155DFC]/[0.07] blur-[60px]" />

              <div className="relative mb-6 flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-[#101B32]">
                    Common facility management gaps
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    Challenges across day-to-day operations
                  </p>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#155DFC] shadow-sm">
                  <Building2 size={19} />
                </div>
              </div>

              <div className="relative grid gap-3">
                {challenges.map((item, index) => (
                  <div
                    key={item.title}
                    className="group flex items-center gap-4 rounded-2xl border border-slate-100 bg-white p-4 transition duration-300 hover:-translate-x-1 hover:border-[#155DFC]/20 hover:shadow-md"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#155DFC]/[0.07] text-[#155DFC]">
                      <item.icon size={18} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-bold text-slate-700">
                        {item.title}
                      </p>
                      <p className="mt-1 text-xs leading-5 text-slate-400">
                        {item.description}
                      </p>
                    </div>
                    <span className="hidden text-xs font-bold text-slate-300 sm:block">
                      0{index + 1}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CAPABILITIES */}
        <section className="relative overflow-hidden bg-[#F5F8FF] px-5 py-24 sm:px-8 lg:py-32">
          <div className="absolute -right-40 top-0 h-[450px] w-[450px] rounded-full bg-[#155DFC]/[0.07] blur-[100px]" />

          <div className="relative mx-auto max-w-[1280px]">
            <SectionTitle
              eyebrow="FACILITY MANAGEMENT CAPABILITIES"
              title={
                <>
                  Every facility activity.{" "}
                  <span className="text-[#155DFC]">
                    One connected platform.
                  </span>
                </>
              }
              description="Qrbuddy brings together the operational capabilities required to coordinate facility service requests, asset records, maintenance activities, inspections and compliance processes."
            />

            <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {capabilities.map((item) => (
                <div
                  key={item.number}
                  className="group relative overflow-hidden rounded-[24px] border border-white bg-white p-7 shadow-[0_10px_35px_-25px_rgba(16,40,90,0.25)] transition duration-300 hover:-translate-y-1.5 hover:border-[#155DFC]/25 hover:shadow-[0_25px_65px_-35px_rgba(21,93,252,0.28)]"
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

                  <ul className="relative mt-6 space-y-3 border-t border-slate-100 pt-5">
                    {item.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-xs leading-5 text-slate-600"
                      >
                        <CheckCircle2
                          size={15}
                          className="mt-0.5 shrink-0 text-[#155DFC]"
                        />
                        {point}
                      </li>
                    ))}
                  </ul>

                  <div className="relative mt-7 flex items-center justify-between border-t border-slate-100 pt-5">
                    <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#155DFC]">
                      {item.tag}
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
                  Connected facility operations
                </p>
                <h3 className="mt-2 text-xl font-bold sm:text-2xl">
                  Bring requests, assets and activities together.
                </h3>
              </div>
              <Link
                href="/#modules"
                className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-[#155DFC] transition hover:-translate-y-1 hover:bg-blue-50"
              >
                Explore Qrbuddy <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>

        {/* WORKFLOW */}
        <section className="px-5 py-24 sm:px-8 lg:py-32">
          <div className="mx-auto max-w-[1280px]">
            <SectionTitle
              eyebrow="A STRUCTURED WAY OF WORKING"
              title={
                <>
                  From facility request to{" "}
                  <span className="text-[#155DFC]">verified completion.</span>
                </>
              }
              description="Create a more consistent facility operations workflow with defined responsibilities, structured execution and traceable activity records."
            />

            <div className="relative mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
              <div className="absolute left-[10%] right-[10%] top-9 hidden h-px bg-gradient-to-r from-[#155DFC]/10 via-[#155DFC]/40 to-[#155DFC]/10 lg:block" />

              {workflow.map((item) => (
                <div key={item.number} className="relative text-center">
                  <div className="relative z-10 mx-auto flex h-[72px] w-[72px] items-center justify-center rounded-[22px] border border-[#155DFC]/15 bg-white text-[#155DFC] shadow-[0_12px_35px_-20px_rgba(21,93,252,0.4)] transition duration-300 hover:-translate-y-2 hover:bg-[#155DFC] hover:text-white">
                    <item.icon size={25} />
                  </div>

                  <p className="mt-5 text-[10px] font-bold tracking-[0.16em] text-[#155DFC]">
                    STEP {item.number}
                  </p>
                  <h3 className="mt-2 text-lg font-bold text-[#101B32]">
                    {item.title}
                  </h3>
                  <p className="mx-auto mt-3 max-w-[210px] text-sm leading-7 text-slate-500">
                    {item.description}
                  </p>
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
                  The operational advantage
                </div>
                <h2 className="max-w-[690px] text-[clamp(35px,4.5vw,56px)] font-bold leading-[1.1] tracking-[-0.045em]">
                  Make facility operations more{" "}
                  <span className="text-[#72A8FF]">
                    visible, structured and accountable.
                  </span>
                </h2>
              </div>

              <p className="max-w-[460px] text-[15px] leading-8 text-slate-400">
                Bring greater structure to facility activities and give teams
                a clearer view of requests, responsibilities, maintenance and
                operational follow-ups.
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
        <section className="bg-white px-5 py-24 sm:px-8 lg:py-28">
          <div className="mx-auto max-w-[940px] text-center">
            <Eyebrow>Facility operations across industries</Eyebrow>

            <h2 className="text-[clamp(32px,4vw,50px)] font-bold leading-[1.1] tracking-[-0.045em] text-[#101B32]">
              One connected approach to facility management across{" "}
              <span className="text-[#155DFC]">different environments.</span>
            </h2>

            <p className="mx-auto mt-6 max-w-[760px] text-[15px] leading-[1.9] text-slate-500 sm:text-base">
              Facility management is an essential operational function across
              healthcare, hospitality, education, manufacturing, corporate
              offices and commercial environments. Qrbuddy helps organisations
              structure facility-related workflows around their teams,
              assets, service activities and operational requirements.
            </p>

            <div className="mt-10 flex flex-wrap justify-center gap-3">
              {[
                "Healthcare",
                "Hospitality",
                "Education",
                "Manufacturing",
                "Corporate Offices",
                "Commercial Facilities",
              ].map((industry) => (
                <span
                  key={industry}
                  className="rounded-full border border-[#155DFC]/15 bg-[#F5F8FF] px-5 py-3 text-xs font-semibold text-slate-600 transition hover:border-[#155DFC]/40 hover:text-[#155DFC]"
                >
                  {industry}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-[#F5F8FF] px-5 py-24 sm:px-8 lg:py-32">
          <div className="mx-auto grid max-w-[1280px] gap-14 lg:grid-cols-[0.75fr_1.25fr]">
            <div>
              <Eyebrow>Frequently asked questions</Eyebrow>

              <h2 className="text-[clamp(32px,4vw,48px)] font-bold leading-[1.1] tracking-[-0.045em] text-[#101B32]">
                Facility management, explained.
              </h2>

              <p className="mt-6 text-[15px] leading-8 text-slate-500">
                Learn how facility management software works and how Qrbuddy
                can support maintenance coordination, asset visibility,
                service requests and digital facility operations.
              </p>

              <div className="mt-8 rounded-2xl border border-[#155DFC]/10 bg-white p-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#155DFC]/[0.08] text-[#155DFC]">
                    <Building2 size={19} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#101B32]">
                      Want to explore Qrbuddy?
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Discuss your facility workflows with our team.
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
        <section className="px-5 py-24 sm:px-8 lg:py-32">
          <div className="relative mx-auto max-w-[1280px] overflow-hidden rounded-[32px] bg-[#101B32] px-7 py-16 text-center sm:px-12 sm:py-20">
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
                <Building2 size={25} />
              </div>

              <p className="mt-7 text-[11px] font-bold uppercase tracking-[0.2em] text-blue-300">
                Make facility operations work better
              </p>

              <h2 className="mt-5 text-[clamp(34px,4.5vw,54px)] font-bold leading-[1.1] tracking-[-0.045em] text-white">
                Bring your facility operations together with Qrbuddy.
              </h2>

              <p className="mx-auto mt-6 max-w-[650px] text-[15px] leading-8 text-white/60 sm:text-base">
                Discover a more structured way to manage facility requests,
                assets, maintenance activities, inspections and operational
                follow-ups.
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
                  href="/#modules"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 px-8 py-4 text-sm font-bold text-white transition hover:bg-white/10"
                >
                  Explore Qrbuddy <ArrowUpRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* <CTA /> */}
      </main>
    </>
  );
}
