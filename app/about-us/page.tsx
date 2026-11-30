
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Building2,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Factory,
  GraduationCap,
  HeartPulse,
  Hotel,
  Layers3,
  Package,
  ScanLine,
  Settings2,
  ShieldCheck,
  ShoppingBag,
  Target,
  Truck,
  Workflow,
  Zap,
} from "lucide-react";
import { CTA } from "@/components/CTA";

const SITE_URL = "https://resources.qrbuddy.in";

export const metadata: Metadata = {
  title: "About QRBuddy | Connected Operations Management Platform",
  description:
    "Discover QRBuddy, a connected operations management platform that helps organizations manage workflows, assets, service requests, inspections, compliance and everyday operations.",
  keywords: [
    "QRBuddy",
    "about QRBuddy",
    "QRBuddy operations management",
    "operations management platform",
    "business operations software",
    "workflow management software",
    "QR code asset management",
    "service request management",
    "digital inspection management",
    "asset and facility management software",
    "operational workflow platform",
    "business process management",
  ],
  alternates: {
    canonical: `${SITE_URL}/about-us`,
  },
  openGraph: {
    title: "About QRBuddy | Bring Your Operations Together",
    description:
      "Learn how QRBuddy helps organizations connect people, processes, assets and operational workflows through one connected platform.",
    url: `${SITE_URL}/about-us`,
    siteName: "QRBuddy",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "About QRBuddy | Connected Operations Platform",
    description:
      "Discover a smarter way to organize workflows, assets, requests and everyday business operations with QRBuddy.",
  },
};

const capabilities = [
  {
    icon: ClipboardCheck,
    title: "Service Request Management",
    description:
      "Bring service requests into an organized process, from reporting and assignment to follow-up and completion.",
  },
  {
    icon: Workflow,
    title: "Workflow & SOP Management",
    description:
      "Structure everyday processes with defined steps, responsibilities and more consistent execution.",
  },
  {
    icon: Package,
    title: "Asset Management",
    description:
      "Connect physical assets with relevant information and operational activities through QR-enabled access.",
  },
  {
    icon: ScanLine,
    title: "QR-enabled Operations",
    description:
      "Bridge physical locations, equipment and digital workflows with convenient QR code access.",
  },
  {
    icon: ShieldCheck,
    title: "Audit & Compliance",
    description:
      "Organize checks, evidence, activities and compliance-related workflows in a more structured environment.",
  },
  {
    icon: BarChart3,
    title: "Operational Visibility",
    description:
      "Make operational activities easier to follow with organized information and activity records.",
  },
  {
    icon: CheckCircle2,
    title: "Feedback Management",
    description:
      "Capture feedback and connect it to the processes and teams responsible for taking action.",
  },
  {
    icon: Layers3,
    title: "Order & Task Management",
    description:
      "Coordinate operational tasks and related activities with clearer ownership and follow-through.",
  },
  {
    icon: Settings2,
    title: "Movement & Gatepass Management",
    description:
      "Organize movement-related requests and operational records through structured workflows.",
  },
];

const principles = [
  {
    number: "01",
    icon: Workflow,
    title: "Structure before complexity",
    description:
      "We believe everyday work should follow understandable processes. Clear workflows help teams know what needs to happen and what comes next.",
  },
  {
    number: "02",
    icon: Target,
    title: "Ownership creates accountability",
    description:
      "Important operational activities need clear responsibilities. Work should be easier to assign, follow and review.",
  },
  {
    number: "03",
    icon: ShieldCheck,
    title: "Visibility builds confidence",
    description:
      "When activities and records are accessible, teams can develop a clearer understanding of what is happening across operations.",
  },
  {
    number: "04",
    icon: BarChart3,
    title: "Improvement is continuous",
    description:
      "Operational information should help organizations identify patterns, understand recurring issues and improve processes over time.",
  },
];

const industries = [
  {
    title: "Manufacturing",
    slug: "manufacturing",
    description:
      "Connect equipment information, maintenance requests, inspections and production support workflows.",
    icon: Factory,
  },
  {
    title: "Healthcare",
    slug: "healthcare",
    description:
      "Organize facility requests, equipment checks, housekeeping and healthcare support operations.",
    icon: HeartPulse,
  },
  {
    title: "Hospitality",
    slug: "hospitality",
    description:
      "Coordinate housekeeping, facility maintenance and hospitality service workflows.",
    icon: Hotel,
  },
  {
    title: "Logistics & Warehousing",
    slug: "logistics",
    description:
      "Structure warehouse activities, equipment workflows, inspections and operational tasks.",
    icon: Truck,
  },
  {
    title: "Retail",
    slug: "retail",
    description:
      "Organize store inspections, maintenance requests and recurring retail operations.",
    icon: ShoppingBag,
  },
  {
    title: "Education",
    slug: "education",
    description:
      "Connect campus facilities, equipment-related workflows and institutional support activities.",
    icon: GraduationCap,
  },
  {
    title: "Construction",
    slug: "construction",
    description:
      "Coordinate site inspections, equipment activities and construction support workflows.",
    icon: Building2,
  },
  {
    title: "Corporate & Offices",
    slug: "corporate",
    description:
      "Organize workplace service requests, facility maintenance and office operations.",
    icon: Building2,
  },
  {
    title: "Other Industries",
    slug: "other-industries",
    description:
      "Explore QR-enabled workflows for specialized business environments and operational needs.",
    icon: Layers3,
  },
];

const operatingSteps = [
  {
    number: "01",
    title: "Capture",
    description: "Bring requests, activities and operational information into view.",
  },
  {
    number: "02",
    title: "Assign",
    description: "Establish clear ownership and responsibility for the work.",
  },
  {
    number: "03",
    title: "Execute",
    description: "Move activities forward through organized workflows.",
  },
  {
    number: "04",
    title: "Verify",
    description: "Document actions, checks and relevant outcomes.",
  },
  {
    number: "05",
    title: "Improve",
    description: "Use operational visibility to support better processes.",
  },
];

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.19em] text-[#155dfc]">
      <span className="h-1.5 w-1.5 rounded-full bg-[#155dfc]" />
      {children}
    </div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
  light = false,
  centered = true,
}: {
  eyebrow: string;
  title: string;
  description: string;
  light?: boolean;
  centered?: boolean;
}) {
  return (
    <div className={`${centered ? "mx-auto text-center" : ""} max-w-3xl`}>
      <div
        className={`mb-5 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[10px] font-bold uppercase tracking-[0.19em] ${
          light
            ? "border-white/15 bg-white/[0.06] text-blue-200"
            : "border-blue-100 bg-blue-50 text-[#155dfc]"
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#155dfc]" />
        {eyebrow}
      </div>

      <h2
        className={`text-3xl font-semibold leading-[1.08] tracking-[-0.05em] sm:text-4xl lg:text-[52px] ${
          light ? "text-white" : "text-[#09172b]"
        }`}
      >
        {title}
      </h2>

      <p
        className={`mt-5 text-base leading-8 ${
          light ? "text-slate-400" : "text-slate-500"
        }`}
      >
        {description}
      </p>
    </div>
  );
}

function PlatformVisual() {
  const workflowItems = [
    {
      icon: ClipboardCheck,
      title: "Request received",
      subtitle: "A new operational activity is captured",
      status: "Captured",
    },
    {
      icon: UsersIcon,
      title: "Responsibility assigned",
      subtitle: "The relevant team is identified",
      status: "Assigned",
    },
    {
      icon: CheckCircle2,
      title: "Activity documented",
      subtitle: "The outcome is recorded",
      status: "Recorded",
    },
  ];

  return (
    <div className="relative mx-auto w-full max-w-[550px]">
      <div className="absolute -inset-12 rounded-full bg-blue-500/15 blur-[100px]" />

      <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[#101d33] p-5 shadow-[0_35px_100px_-30px_rgba(0,0,0,0.75)] sm:p-7">
        <div className="flex items-center justify-between border-b border-white/10 pb-5">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#155dfc] text-white shadow-lg shadow-blue-900/40">
              <ScanLine size={21} />
            </div>
            <div>
              <p className="text-sm font-bold tracking-tight text-white">
                QRBuddy
              </p>
              <p className="mt-1 text-[10px] text-slate-400">
                Connected operations
              </p>
            </div>
          </div>
          <span className="rounded-full border border-blue-400/20 bg-blue-400/10 px-3 py-1.5 text-[9px] font-semibold text-blue-200">
            Platform overview
          </span>
        </div>

        <div className="mt-6">
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
            A connected operational environment
          </p>
          <h3 className="mt-2 text-xl font-semibold tracking-tight text-white">
            Work, connected.
          </h3>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3">
          {[
            { label: "Workflows", icon: Workflow },
            { label: "Assets", icon: Package },
            { label: "Inspections", icon: ClipboardCheck },
            { label: "Compliance", icon: ShieldCheck },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.045] p-4"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-500/10 text-blue-300">
                  <Icon size={17} />
                </div>
                <span className="text-xs font-semibold text-slate-200">
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>

        <div className="mt-5 rounded-2xl border border-white/[0.08] bg-[#17263e] p-5">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold text-white">
              Operational workflow
            </p>
            <Workflow size={17} className="text-blue-300" />
          </div>

          <div className="mt-5 space-y-3">
            {workflowItems.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.035] p-3.5"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-300">
                    <Icon size={18} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold text-white">
                      {item.title}
                    </p>
                    <p className="mt-1 text-[9px] text-slate-400">
                      {item.subtitle}
                    </p>
                  </div>
                  <span
                    className={`hidden rounded-full px-2 py-1 text-[8px] font-semibold sm:block ${
                      index === 2
                        ? "bg-emerald-400/10 text-emerald-300"
                        : "bg-blue-400/10 text-blue-200"
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-4 flex items-center gap-3 rounded-xl border border-blue-400/15 bg-blue-500/[0.08] p-4">
          <Zap size={18} className="shrink-0 text-blue-300" />
          <p className="text-[10px] leading-5 text-slate-300">
            A conceptual illustration of QRBuddy&apos;s connected
            operational approach.
          </p>
        </div>
      </div>

      <div className="absolute -left-6 top-24 hidden rounded-2xl border border-white/10 bg-[#1b2a43] p-4 shadow-2xl lg:block">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-500/15 text-blue-300">
            <Layers3 size={17} />
          </div>
          <div>
            <p className="text-[10px] font-bold text-white">
              One connected platform
            </p>
            <p className="mt-1 text-[9px] text-slate-400">
              Across operational activities
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function UsersIcon({ size = 18 }: { size?: number }) {
  return <Layers3 size={size} />;
}

export default function AboutPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "QRBuddy",
        url: SITE_URL,
        description:
          "QRBuddy is a connected operations management platform that helps organizations structure workflows, service requests, assets, inspections and operational activities.",
      },
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/about-us#webpage`,
        url: `${SITE_URL}/about-us`,
        name: "About QRBuddy",
        description:
          "Learn about QRBuddy and its connected approach to operations management, workflow coordination and operational visibility.",
        isPartOf: {
          "@id": `${SITE_URL}/#website`,
        },
        about: {
          "@id": `${SITE_URL}/#organization`,
        },
        breadcrumb: {
          "@id": `${SITE_URL}/about-us#breadcrumb`,
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${SITE_URL}/about-us#breadcrumb`,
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
            name: "About QRBuddy",
            item: `${SITE_URL}/about-us`,
          },
        ],
      },
      {
        "@type": "SoftwareApplication",
        name: "QRBuddy",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "A connected operations management platform for organizing workflows, service requests, assets, inspections and operational activities.",
        url: SITE_URL,
      },
    ],
  };

  return (
    <main className="overflow-hidden bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />

      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-[#071326]">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -right-40 -top-40 h-[650px] w-[650px] rounded-full bg-blue-600/20 blur-[140px]" />
          <div className="absolute -bottom-64 -left-40 h-[600px] w-[600px] rounded-full bg-indigo-600/15 blur-[140px]" />
          <div className="absolute inset-0 opacity-[0.12] [background-image:linear-gradient(rgba(255,255,255,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.12)_1px,transparent_1px)] [background-size:64px_64px]" />
        </div>

        <div className="mx-auto max-w-7xl px-6 pb-24 pt-28 sm:px-0 lg:px-0 lg:pb-32 lg:pt-36">
          

          <div className="grid items-center gap-16 lg:grid-cols-[1.02fr_0.98fr] lg:gap-10">
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-400/[0.08] px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-blue-200">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                Get to know QRBuddy
              </div>

              <h1 className="mt-8 max-w-2xl text-[43px] font-semibold leading-[1.06] tracking-[-0.06em] text-white sm:text-6xl lg:text-[68px]">
                Operations deserve
                <span className="mt-2 block bg-gradient-to-r from-blue-300 via-blue-400 to-indigo-300 bg-clip-text text-transparent">
                  a better way to work.
                </span>
              </h1>

              <p className="mt-7 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
                QRBuddy brings people, processes, assets and everyday
                operational activities together in one connected platform.
                Make work easier to organize, follow and improve.
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/qrbuddy"
                  className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#155dfc] px-7 py-4 text-sm font-semibold text-white shadow-[0_12px_40px_-12px_rgba(21,93,252,0.8)] transition-all duration-300 hover:-translate-y-1 hover:bg-blue-500"
                >
                  Discover the platform
                  <ArrowRight
                    size={17}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>

                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-7 py-4 text-sm font-semibold text-white transition hover:border-white/40 hover:bg-white/[0.06]"
                >
                  Talk to our team
                  <ArrowUpRight size={16} />
                </Link>
              </div>

              <div className="mt-12 flex flex-wrap gap-x-7 gap-y-4 border-t border-white/10 pt-7">
                {[
                  "Connected workflows",
                  "QR-enabled operations",
                  "Operational visibility",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 text-xs text-slate-300"
                  >
                    <CheckCircle2 size={15} className="text-blue-400" />
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="relative lg:pl-4">
              <PlatformVisual />
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-blue-400/50 to-transparent" />
      </section>

      {/* INTRODUCTION */}
      <section className="px-6 py-24 sm:px-10 lg:px-12 lg:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionLabel>Who we are</SectionLabel>

            <h2 className="text-3xl font-semibold leading-[1.1] tracking-[-0.05em] text-[#09172b] sm:text-5xl">
              A more connected way to manage the work behind your business.
            </h2>

            <p className="mt-7 text-base leading-8 text-slate-500">
              Every organization depends on countless activities happening
              every day. Requests need attention. Assets need care. Tasks
              need ownership. Inspections need to be completed. Processes
              need to be followed.
            </p>

            <p className="mt-5 text-base leading-8 text-slate-500">
              But when these activities are spread across spreadsheets,
              messages, paper records and disconnected systems, it becomes
              harder to maintain a clear picture of everyday operations.
            </p>

            <p className="mt-5 text-base font-medium leading-8 text-slate-700">
              QRBuddy is designed to bring these operational activities
              into a more structured, accessible and connected environment.
            </p>

            <Link
              href="/qrbuddy"
              className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-[#155dfc] transition hover:gap-3"
            >
              Explore what QRBuddy can do
              <ArrowRight size={17} />
            </Link>
          </div>

          <div className="relative">
            <div className="absolute -inset-6 rounded-[35px] bg-blue-100/60 blur-2xl" />
            <div className="relative rounded-[28px] border border-slate-200 bg-[#f7faff] p-5 sm:p-8">
              <div className="rounded-[22px] border border-slate-200 bg-white p-6 shadow-[0_20px_60px_-35px_rgba(15,40,70,0.25)] sm:p-8">
                <div className="flex items-center gap-4 border-b border-slate-100 pb-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-[#155dfc]">
                    <Settings2 size={23} />
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.17em] text-slate-400">
                      The QRBuddy approach
                    </p>
                    <h3 className="mt-1 text-xl font-semibold tracking-tight text-slate-950">
                      Operational clarity
                    </h3>
                  </div>
                </div>

                <div className="mt-6 space-y-4">
                  {[
                    "Make work visible",
                    "Make ownership clear",
                    "Make execution traceable",
                    "Make improvement continuous",
                  ].map((item, index) => (
                    <div
                      key={item}
                      className="flex items-center gap-4 rounded-xl border border-slate-100 bg-slate-50 p-4"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#155dfc]">
                        {index === 0 ? (
                          <ScanLine size={17} />
                        ) : index === 1 ? (
                          <Target size={17} />
                        ) : index === 2 ? (
                          <ShieldCheck size={17} />
                        ) : (
                          <BarChart3 size={17} />
                        )}
                      </span>
                      <span className="text-sm font-semibold text-slate-700">
                        {item}
                      </span>
                      <Check
                        size={17}
                        className="ml-auto text-emerald-500"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PURPOSE */}
      <section className="relative isolate overflow-hidden bg-[#071326] px-6 py-24 sm:px-10 lg:px-12 lg:py-32">
        <div className="absolute -right-40 -top-32 -z-10 h-[500px] w-[500px] rounded-full bg-blue-600/15 blur-[130px]" />

        <div className="mx-auto max-w-5xl text-center">
          <SectionHeading
            light
            eyebrow="Our purpose"
            title="Turn operational complexity into structured execution."
            description="Our purpose is to help organizations bring greater structure to the everyday work that keeps their business moving. QRBuddy connects operational activities with workflows that make responsibilities and progress easier to follow."
          />

          <div className="mt-14 grid gap-4 text-left sm:grid-cols-3">
            {[
              {
                icon: Workflow,
                title: "Connect",
                description:
                  "Bring related people, processes, assets and activities together.",
              },
              {
                icon: Target,
                title: "Coordinate",
                description:
                  "Give everyday operational work clearer structure and ownership.",
              },
              {
                icon: BarChart3,
                title: "Improve",
                description:
                  "Create better visibility into activities and opportunities to improve.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-[23px] border border-white/10 bg-white/[0.045] p-7 transition duration-300 hover:border-blue-400/30 hover:bg-white/[0.075]"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500/15 text-blue-300">
                    <Icon size={22} />
                  </div>
                  <h3 className="mt-7 text-xl font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-400">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PLATFORM CAPABILITIES */}
      <section className="px-6 py-24 sm:px-10 lg:px-12 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="The QRBuddy platform"
            title="One connected platform for the work behind the work."
            description="QRBuddy brings together operational capabilities that are often managed separately. Explore a connected approach to service requests, workflows, assets, inspections and business operations."
          />

          <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="group rounded-[24px] border border-slate-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-950/[0.05]"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-[#155dfc] transition duration-300 group-hover:bg-[#155dfc] group-hover:text-white">
                      <Icon size={22} />
                    </div>
                    <span className="text-[10px] font-bold tracking-[0.15em] text-slate-300">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="mt-7 text-lg font-semibold tracking-tight text-slate-950">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-500">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/#modules"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-7 py-3.5 text-sm font-semibold text-slate-800 transition hover:border-blue-200 hover:bg-blue-50 hover:text-[#155dfc]"
            >
              Explore all platform modules
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* HOW WE THINK */}
      <section className="bg-[#f6f9fd] px-6 py-24 sm:px-10 lg:px-12 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="What guides us"
            title="Technology should work around real operational needs."
            description="The best operational processes are understandable, repeatable and accountable. These principles guide the way QRBuddy approaches connected business operations."
          />

          <div className="mt-16 grid gap-5 md:grid-cols-2">
            {principles.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.number}
                  className="group rounded-[25px] border border-slate-200 bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-950/[0.04] sm:p-9"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-[#155dfc] transition group-hover:bg-[#155dfc] group-hover:text-white">
                      <Icon size={22} />
                    </div>
                    <span className="text-xs font-bold tracking-[0.16em] text-blue-300">
                      {item.number}
                    </span>
                  </div>

                  <h3 className="mt-7 text-xl font-semibold tracking-tight text-slate-950">
                    {item.title}
                  </h3>
                  <p className="mt-3 max-w-lg text-sm leading-7 text-slate-500">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="px-6 py-24 sm:px-10 lg:px-12 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Who QRBuddy is built for"
            title="Different industries. Connected operational thinking."
            description="From manufacturing facilities and healthcare environments to hotels, warehouses, retail stores and corporate workplaces, QRBuddy supports a workflow-led approach to organizing everyday operations."
          />

          <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry, index) => {
              const Icon = industry.icon;

              return (
                <Link
                  key={industry.slug}
                  href={`/industries/${industry.slug}`}
                  className="group rounded-[23px] border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-950/[0.05]"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-[#155dfc] transition group-hover:bg-[#155dfc] group-hover:text-white">
                      <Icon size={22} />
                    </div>
                    <span className="text-[10px] font-bold tracking-[0.15em] text-slate-300">
                      0{index + 1}
                    </span>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-3">
                    <h3 className="text-lg font-semibold tracking-tight text-slate-950">
                      {industry.title}
                    </h3>
                    <ArrowUpRight
                      size={18}
                      className="shrink-0 text-slate-400 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#155dfc]"
                    />
                  </div>

                  <p className="mt-3 text-sm leading-7 text-slate-500">
                    {industry.description}
                  </p>
                </Link>
              );
            })}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/industries"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#155dfc] transition hover:gap-3"
            >
              Discover all industries
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* OPERATING MODEL */}
      <section className="relative isolate overflow-hidden bg-[#071326] px-6 py-24 sm:px-10 lg:px-12 lg:py-32">
        <div className="absolute -left-40 bottom-0 -z-10 h-[500px] w-[500px] rounded-full bg-blue-600/15 blur-[130px]" />

        <div className="mx-auto max-w-7xl">
          <SectionHeading
            light
            eyebrow="The QRBuddy approach"
            title="Capture. Assign. Execute. Verify. Improve."
            description="Operational excellence is built through the consistent execution of everyday activities. QRBuddy is designed around a connected process that helps teams organize work and follow it through."
          />

          <div className="relative mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {operatingSteps.map((step, index) => (
              <div
                key={step.number}
                className="rounded-[23px] border border-white/10 bg-white/[0.045] p-6 transition duration-300 hover:border-blue-400/30 hover:bg-white/[0.075]"
              >
                <div className="flex items-center justify-between">
                  <span className="text-3xl font-semibold tracking-[-0.05em] text-blue-300">
                    {step.number}
                  </span>
                  {index !== 4 && (
                    <ArrowRight
                      size={17}
                      className="hidden text-blue-300/50 lg:block"
                    />
                  )}
                </div>
                <h3 className="mt-8 text-xl font-semibold text-white">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-400">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
     <CTA />
    </main>
  );
}
