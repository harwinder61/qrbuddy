
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  Factory,
  GraduationCap,
  HardHat,
  HeartPulse,
  Hotel,
  Layers3,
  Package,
  ShieldCheck,
  ShoppingBag,
  Truck,
  Users2,
  Workflow,
  Zap,
} from "lucide-react";

const SITE_URL = "https://resources.qrbuddy.in";

export const metadata: Metadata = {
  title: "Industries We Serve | QR-Based Operations Management Software | QRBuddy",
  description:
    "Discover how QRBuddy helps businesses across manufacturing, healthcare, hospitality, logistics, retail, education, construction and more streamline operations, manage assets, track tasks and improve accountability.",
  keywords: [
    "industry operations management software",
    "QR code operations management",
    "QR based asset management",
    "facility management software",
    "service operations management",
    "manufacturing operations software",
    "healthcare facility management",
    "hospitality operations management",
    "logistics operations management",
    "retail operations software",
    "education facility management",
    "construction site management",
    "compliance and audit management",
    "digital workflow management",
    "QRBuddy industries",
  ],
  alternates: {
    canonical: `${SITE_URL}/industries`,
  },
  openGraph: {
    title: "Industries We Serve | QRBuddy",
    description:
      "One connected operations platform. Flexible workflows for the industries that keep businesses moving.",
    url: `${SITE_URL}/industries`,
    siteName: "QRBuddy",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Industries We Serve | QRBuddy",
    description:
      "Discover smarter operations, asset visibility and workflow management with QRBuddy.",
  },
};

const industries = [
  {
    number: "01",
    name: "Manufacturing",
    slug: "manufacturing",
    category: "Production & Industrial",
    description:
      "Bring production facilities, equipment, maintenance activities and operational teams into one connected workflow.",
    detail:
      "Coordinate equipment inspections, maintenance requests, safety checks and routine operational tasks with clear ownership and traceable records.",
    icon: Factory,
    tags: ["Equipment tracking", "Maintenance", "Inspections"],
    featured: true,
  },
  {
    number: "02",
    name: "Healthcare",
    slug: "healthcare",
    category: "Healthcare & Medical",
    description:
      "Support organized facility operations across hospitals, clinics, diagnostic centres and healthcare environments.",
    detail:
      "Coordinate facility requests, equipment checks, housekeeping workflows and maintenance activities while keeping operational records accessible.",
    icon: HeartPulse,
    tags: ["Facility operations", "Asset checks", "Service requests"],
  },
  {
    number: "03",
    name: "Hospitality",
    slug: "hospitality",
    category: "Hotels & Guest Services",
    description:
      "Keep hotel operations, housekeeping, maintenance and service teams aligned throughout the guest experience.",
    detail:
      "Organize room-related tasks, maintenance requests, routine inspections and service workflows across departments and properties.",
    icon: Hotel,
    tags: ["Housekeeping", "Guest services", "Maintenance"],
  },
  {
    number: "04",
    name: "Logistics & Warehousing",
    slug: "logistics",
    category: "Supply Chain & Distribution",
    description:
      "Improve operational visibility across warehouses, storage facilities, distribution centres and logistics teams.",
    detail:
      "Structure warehouse inspections, equipment checks, task assignments and facility workflows with QR-enabled access to relevant information.",
    icon: Truck,
    tags: ["Warehouse operations", "Asset visibility", "Task tracking"],
  },
  {
    number: "05",
    name: "Retail",
    slug: "retail",
    category: "Stores & Retail Networks",
    description:
      "Create consistent operational processes across stores, outlets, stockrooms and multi-location retail environments.",
    detail:
      "Coordinate store inspections, maintenance requests, housekeeping tasks and recurring operational checklists across locations.",
    icon: ShoppingBag,
    tags: ["Store operations", "Inspections", "Multi-location"],
  },
  {
    number: "06",
    name: "Education",
    slug: "education",
    category: "Schools & Institutions",
    description:
      "Manage campus facilities, equipment, maintenance requests and everyday operational responsibilities.",
    detail:
      "Bring facility teams, administrators and support staff together through organized workflows for classrooms, common areas and campus assets.",
    icon: GraduationCap,
    tags: ["Campus management", "Facility checks", "Asset tracking"],
  },
  {
    number: "07",
    name: "Construction",
    slug: "construction",
    category: "Projects & Infrastructure",
    description:
      "Organize site activities, equipment checks, safety inspections and operational tasks across construction projects.",
    detail:
      "Give site teams a structured way to access task information, record inspections, report issues and coordinate site-level responsibilities.",
    icon: HardHat,
    tags: ["Site inspections", "Equipment", "Safety workflows"],
  },
  {
    number: "08",
    name: "Corporate & Offices",
    slug: "corporate",
    category: "Workplaces & Facilities",
    description:
      "Bring workplace services, office maintenance, facility inspections and internal operations into a connected system.",
    detail:
      "Coordinate office requests, meeting-space checks, maintenance activities and recurring workplace tasks across teams and locations.",
    icon: Building2,
    tags: ["Workplace operations", "Facility management", "Requests"],
  },
  {
    number: "09",
    name: "Other Industries",
    slug: "other-industries",
    category: "Flexible Business Operations",
    description:
      "Adapt QRBuddy workflows to the operational needs of specialized businesses and evolving work environments.",
    detail:
      "Build structured processes for assets, inspections, service requests and recurring tasks without relying on disconnected communication channels.",
    icon: Layers3,
    tags: ["Custom workflows", "Task management", "Operational visibility"],
  },
];

const capabilities = [
  {
    icon: Workflow,
    title: "Connected workflows",
    description:
      "Organize requests, assignments, execution and verification in a structured operational flow.",
  },
  {
    icon: Package,
    title: "Asset visibility",
    description:
      "Make relevant asset information and operational records easier to access through QR-enabled workflows.",
  },
  {
    icon: ClipboardCheck,
    title: "Inspections & audits",
    description:
      "Structure routine checks, inspection activities and compliance-related records.",
  },
  {
    icon: Users2,
    title: "Team accountability",
    description:
      "Give teams clearer responsibilities, task ownership and visibility into operational progress.",
  },
];

const faqs = [
  {
    question: "Which industries can use QRBuddy?",
    answer:
      "QRBuddy is designed for businesses with operational workflows, assets, facilities, inspections or service activities. It can support manufacturing, healthcare, hospitality, logistics, retail, education, construction, corporate workplaces and other specialized environments.",
  },
  {
    question: "Can QRBuddy support multiple business locations?",
    answer:
      "QRBuddy can be used to organize operational activities across different facilities and locations. The workflows you configure can help teams manage tasks, requests and operational information in a more consistent way.",
  },
  {
    question: "How does QR code technology help industry operations?",
    answer:
      "QR codes can connect physical assets, equipment or locations to relevant digital information and workflows. Teams can scan a code to access the appropriate operational context, submit requests or complete assigned activities.",
  },
  {
    question: "Can workflows be adapted to different industries?",
    answer:
      "Yes. Different industries have different operational requirements. QRBuddy's workflow-led approach is intended to help businesses organize activities around their processes, teams, assets and facilities.",
  },
  {
    question: "Is QRBuddy only an asset management platform?",
    answer:
      "No. QRBuddy is positioned as a broader operations platform. Its use cases can include service operations, facility management, asset-related workflows, inspections, compliance activities and task coordination.",
  },
];

function SectionHeading({
  eyebrow,
  title,
  description,
  light = false,
}: {
  eyebrow: string;
  title: string;
  description: string;
  light?: boolean;
}) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <div
        className={`mb-5 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.19em] ${
          light
            ? "border-white/15 bg-white/[0.06] text-blue-200"
            : "border-blue-100 bg-blue-50 text-[#155dfc]"
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#155dfc]" />
        {eyebrow}
      </div>

      <h2
        className={`text-3xl font-semibold tracking-[-0.045em] sm:text-4xl lg:text-[52px] lg:leading-[1.08] ${
          light ? "text-white" : "text-slate-950"
        }`}
      >
        {title}
      </h2>

      <p
        className={`mx-auto mt-5 max-w-2xl text-base leading-8 ${
          light ? "text-slate-400" : "text-slate-500"
        }`}
      >
        {description}
      </p>
    </div>
  );
}

function IndustryCard({
  industry,
}: {
  industry: (typeof industries)[number];
}) {
  const Icon = industry.icon;

  return (
    <Link
      href={`/industries/${industry.slug}`}
      className="group relative flex h-full flex-col overflow-hidden rounded-[26px] border border-slate-200/80 bg-white p-7 transition-all duration-500 hover:-translate-y-1.5 hover:border-blue-200 hover:shadow-[0_24px_70px_-28px_rgba(21,93,252,0.22)] sm:p-8"
    >
      <div className="absolute -right-16 -top-16 h-44 w-44 rounded-full bg-blue-50 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />

      <div className="relative flex items-start justify-between">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-100 bg-blue-50 text-[#155dfc] transition-all duration-500 group-hover:scale-105 group-hover:bg-[#155dfc] group-hover:text-white">
          <Icon size={25} strokeWidth={1.7} />
        </div>

        <span className="text-xs font-medium tracking-[0.18em] text-slate-300">
          {industry.number}
        </span>
      </div>

      <div className="relative mt-8">
        <p className="text-[10px] font-semibold uppercase tracking-[0.17em] text-[#155dfc]">
          {industry.category}
        </p>

        <h3 className="mt-3 text-[25px] font-semibold tracking-[-0.04em] text-slate-950">
          {industry.name}
        </h3>

        <p className="mt-3 text-sm leading-7 text-slate-500">
          {industry.description}
        </p>
      </div>

      <div className="relative mt-6 flex flex-wrap gap-2">
        {industry.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-[10px] font-medium text-slate-500"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="relative mt-auto flex items-center justify-between border-t border-slate-100 pt-6 mt-8">
        <span className="text-sm font-semibold text-slate-800">
          Explore industry
        </span>
        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition-all duration-300 group-hover:border-[#155dfc] group-hover:bg-[#155dfc] group-hover:text-white">
          <ArrowUpRight size={17} />
        </span>
      </div>
    </Link>
  );
}

function OperationsVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[560px]">
      <div className="absolute -inset-8 rounded-full bg-blue-500/15 blur-[90px]" />

      <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[#101b31] p-4 shadow-[0_35px_100px_-30px_rgba(0,0,0,0.7)] sm:p-6">
        <div className="flex items-center justify-between border-b border-white/10 pb-5">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#155dfc] text-white">
              <Layers3 size={18} />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">
                Operations overview
              </p>
              <p className="mt-0.5 text-[10px] text-slate-400">
                Connected workplace
              </p>
            </div>
          </div>
          <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1.5 text-[10px] font-medium text-emerald-300">
            Live workflow concept
          </span>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3">
          {[
            { label: "Service requests", value: "Requests" },
            { label: "Asset operations", value: "Assets" },
            { label: "Routine checks", value: "Inspections" },
            { label: "Team coordination", value: "Workflows" },
          ].map((item, index) => (
            <div
              key={item.label}
              className="rounded-2xl border border-white/[0.08] bg-white/[0.045] p-4"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-slate-400">
                  {item.label}
                </span>
                <span
                  className={`h-2 w-2 rounded-full ${
                    index === 0
                      ? "bg-blue-400"
                      : index === 1
                        ? "bg-violet-400"
                        : index === 2
                          ? "bg-emerald-400"
                          : "bg-amber-400"
                  }`}
                />
              </div>
              <p className="mt-4 text-lg font-semibold text-white">
                {item.value}
              </p>
              <div className="mt-3 h-1 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-[#397bff]"
                  style={{ width: `${[78, 62, 86, 70][index]}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 rounded-2xl border border-white/[0.08] bg-white/[0.035] p-5">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold text-white">
              A connected operational workflow
            </p>
            <Workflow size={16} className="text-blue-300" />
          </div>

          <div className="mt-5 grid grid-cols-4 gap-2">
            {[
              ["01", "Request"],
              ["02", "Assign"],
              ["03", "Execute"],
              ["04", "Verify"],
            ].map(([number, label], index) => (
              <div key={number} className="relative">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-[10px] font-semibold text-blue-300">
                  {number}
                </div>
                <p className="mt-2 text-[10px] font-medium text-slate-300">
                  {label}
                </p>
                {index !== 3 && (
                  <div className="absolute left-10 top-[17px] h-px w-[calc(100%-30px)] bg-blue-400/30" />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-4 flex items-center gap-3 rounded-2xl border border-blue-400/15 bg-blue-500/[0.08] p-4">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-500/15 text-blue-300">
            <ShieldCheck size={18} />
          </div>
          <div>
            <p className="text-xs font-semibold text-white">
              Visibility across operations
            </p>
            <p className="mt-1 text-[10px] leading-5 text-slate-400">
              A conceptual view of connected tasks, teams and operational
              information.
            </p>
          </div>
        </div>
      </div>

      <div className="absolute -left-5 top-16 hidden rounded-2xl border border-white/10 bg-[#1a2943] p-4 shadow-2xl sm:block">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-blue-500/15 text-blue-300">
            <Zap size={15} />
          </div>
          <div>
            <p className="text-[10px] font-semibold text-white">
              QR-enabled access
            </p>
            <p className="text-[9px] text-slate-400">
              Connect physical to digital
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function IndustriesPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${SITE_URL}/industries#webpage`,
        url: `${SITE_URL}/industries`,
        name: "Industries We Serve | QRBuddy",
        description:
          "Explore the industries supported by QRBuddy's connected operations management platform.",
        isPartOf: {
          "@id": `${SITE_URL}/#website`,
        },
        mainEntity: {
          "@id": `${SITE_URL}/industries#industries`,
        },
      },
      {
        "@type": "ItemList",
        "@id": `${SITE_URL}/industries#industries`,
        name: "Industries supported by QRBuddy",
        itemListOrder: "https://schema.org/ItemListOrderAscending",
        numberOfItems: industries.length,
        itemListElement: industries.map((industry, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: industry.name,
          url: `${SITE_URL}/industries/${industry.slug}`,
          description: industry.description,
        })),
      },
      {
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
            name: "Industries",
            item: `${SITE_URL}/industries`,
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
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
          <div className="absolute -right-40 -top-40 h-[600px] w-[600px] rounded-full bg-blue-600/20 blur-[130px]" />
          <div className="absolute -bottom-60 -left-40 h-[600px] w-[600px] rounded-full bg-indigo-600/15 blur-[130px]" />
          <div className="absolute inset-0 opacity-[0.13] [background-image:linear-gradient(rgba(255,255,255,0.13)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.13)_1px,transparent_1px)] [background-size:64px_64px]" />
        </div>

        <div className="mx-auto grid max-w-7xl items-center gap-16 pb-24 pt-28  lg:grid-cols-[1.02fr_0.98fr] lg:gap-10 lg:pb-32 lg:pt-36">
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-400/[0.08] px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-blue-200">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
              One platform. Many industries.
            </div>

            <h1 className="mt-8 max-w-2xl text-[43px] font-semibold leading-[1.06] tracking-[-0.055em] text-white sm:text-6xl lg:text-[68px]">
              Operations built around
              <span className="block bg-gradient-to-r from-blue-300 via-blue-400 to-indigo-300 bg-clip-text text-transparent">
                your industry.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
              Every industry works differently. Your operations platform
              should understand that. QRBuddy helps connect people, assets,
              facilities and everyday workflows through one structured
              operational experience.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#155dfc] px-7 py-4 text-sm font-semibold text-white shadow-[0_12px_40px_-12px_rgba(21,93,252,0.8)] transition-all duration-300 hover:-translate-y-1 hover:bg-blue-500"
              >
                Discuss your requirements
                <ArrowRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

              <Link
                href="#industries"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-7 py-4 text-sm font-semibold text-white transition-all hover:border-white/40 hover:bg-white/[0.06]"
              >
                Explore industries
                <ArrowRight size={16} />
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap gap-x-7 gap-y-4 border-t border-white/10 pt-7">
              {[
                "QR-enabled workflows",
                "Connected operations",
                "Flexible use cases",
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
            <OperationsVisual />
          </div>
        </div>

        <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-blue-400/50 to-transparent" />
      </section>

      {/* INTRODUCTION */}
      <section className="px-6 py-24 sm:px-10 lg:px-12 lg:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#155dfc]">
              Built for real-world operations
            </p>

            <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-[-0.045em] text-slate-950 sm:text-5xl">
              Different industries.
              <span className="block text-[#155dfc]">
                Shared operational challenges.
              </span>
            </h2>
          </div>

          <div className="space-y-5 text-base leading-8 text-slate-500">
            <p>
              From manufacturing floors and healthcare facilities to
              warehouses, hotels and corporate workplaces, businesses depend
              on people completing the right tasks at the right time.
            </p>
            <p>
              Yet operational information is often spread across spreadsheets,
              paper checklists, messages and disconnected systems. This can
              make it harder to track requests, coordinate teams and maintain
              consistent processes.
            </p>
            <p className="font-medium text-slate-800">
              QRBuddy brings these operational activities into a more
              connected, organized and accessible workflow.
            </p>
          </div>
        </div>
      </section>

      {/* INDUSTRY GRID */}
      <section
        id="industries"
        className="scroll-mt-20 bg-[#f7f9fc] px-6 py-24 sm:px-10 lg:px-12 lg:py-32"
      >
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Industries we support"
            title="Designed for the way your industry works."
            description="Explore how QRBuddy can support operational workflows across different business environments, teams and facilities."
          />

          <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry) => (
              <IndustryCard key={industry.slug} industry={industry} />
            ))}
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-5 rounded-[24px] border border-blue-100 bg-white p-7 sm:flex-row sm:p-9">
            <div>
              <p className="text-lg font-semibold tracking-tight text-slate-950">
                Your industry not listed?
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                Tell us about your operational environment and the workflows
                you want to organize.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-3 rounded-full bg-[#155dfc] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Talk to our team
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* CAPABILITIES */}
      <section className="px-6 py-24 sm:px-10 lg:px-12 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="One connected platform"
            title="The operational foundation behind every industry."
            description="Different teams may have different responsibilities, but the need for visibility, accountability and organized execution is shared."
          />

          <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {capabilities.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="group rounded-[25px] border border-slate-200 bg-white p-7 transition-all duration-500 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-950/[0.05]"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-[#155dfc] transition-colors group-hover:bg-[#155dfc] group-hover:text-white">
                      <Icon size={22} strokeWidth={1.7} />
                    </div>
                    <span className="text-xs font-semibold tracking-widest text-slate-300">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-8 text-lg font-semibold tracking-tight text-slate-950">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-500">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* HOW IT CONNECTS */}
      <section className="relative isolate overflow-hidden bg-[#071326] px-6 py-24 sm:px-10 lg:px-12 lg:py-32">
        <div className="absolute -right-40 top-0 -z-10 h-[500px] w-[500px] rounded-full bg-blue-600/15 blur-[120px]" />
        <div className="absolute -left-40 bottom-0 -z-10 h-[400px] w-[400px] rounded-full bg-indigo-600/10 blur-[120px]" />

        <div className="mx-auto max-w-7xl">
          <SectionHeading
            light
            eyebrow="From activity to accountability"
            title="A clearer way to move work forward."
            description="QRBuddy helps organize the operational journey, from identifying a need to completing and verifying the work."
          />

          <div className="relative mt-20 grid gap-4 md:grid-cols-4">
            {[
              {
                number: "01",
                title: "Request",
                description:
                  "Capture a service need, issue or operational activity.",
              },
              {
                number: "02",
                title: "Assign",
                description:
                  "Make responsibilities and task ownership clear.",
              },
              {
                number: "03",
                title: "Execute",
                description:
                  "Help teams carry out the required operational work.",
              },
              {
                number: "04",
                title: "Verify",
                description:
                  "Record completion and keep relevant activity traceable.",
              },
            ].map((step, index) => (
              <div
                key={step.number}
                className="relative rounded-[24px] border border-white/10 bg-white/[0.045] p-7 backdrop-blur-sm transition-all duration-300 hover:border-blue-400/40 hover:bg-white/[0.075]"
              >
                <div className="flex items-center justify-between">
                  <span className="text-3xl font-semibold tracking-[-0.05em] text-blue-300">
                    {step.number}
                  </span>
                  {index !== 3 && (
                    <ArrowRight
                      size={18}
                      className="hidden text-blue-300/50 md:block"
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

          <div className="mt-12 text-center">
            <Link
              href="/modules"
              className="inline-flex items-center gap-2 text-sm font-semibold text-blue-300 transition hover:text-white"
            >
              Explore the QRBuddy platform modules
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* INDUSTRY DETAIL STRIP */}
      <section className="px-6 py-24 sm:px-10 lg:px-12 lg:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#155dfc]">
              Adaptable by design
            </p>

            <h2 className="mt-5 text-3xl font-semibold leading-[1.1] tracking-[-0.05em] text-slate-950 sm:text-5xl">
              Your workflows.
              <span className="block text-[#155dfc]">
                Your operational context.
              </span>
            </h2>

            <p className="mt-6 max-w-xl text-base leading-8 text-slate-500">
              A manufacturing facility, a hotel and a corporate office do not
              operate in the same way. Their teams, assets, service needs and
              inspection routines are different.
            </p>

            <p className="mt-4 max-w-xl text-base leading-8 text-slate-500">
              QRBuddy provides a connected foundation for organizing these
              activities, helping businesses bring structure to the workflows
              that matter in their own environment.
            </p>

            <Link
              href="/contact"
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#155dfc] px-7 py-4 text-sm font-semibold text-white transition hover:-translate-y-1 hover:bg-blue-700"
            >
              Find the right solution
              <ArrowRight size={17} />
            </Link>
          </div>

          <div className="relative">
            <div className="absolute -inset-8 rounded-full bg-blue-100/70 blur-[80px]" />

            <div className="relative overflow-hidden rounded-[30px] border border-slate-200 bg-[#f8faff] p-6 sm:p-9">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#155dfc]">
                    QRBuddy ecosystem
                  </p>
                  <p className="mt-2 text-xl font-semibold tracking-tight text-slate-950">
                    Connected operations
                  </p>
                </div>
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#155dfc] text-white shadow-lg shadow-blue-500/20">
                  <Layers3 size={21} />
                </div>
              </div>

              <div className="relative mt-10 flex flex-col items-center">
                <div className="flex h-20 w-20 items-center justify-center rounded-[25px] bg-[#155dfc] text-white shadow-[0_16px_40px_-12px_rgba(21,93,252,0.65)]">
                  <Workflow size={32} />
                </div>
                <p className="mt-3 text-sm font-semibold text-slate-900">
                  QRBuddy platform
                </p>
                <div className="h-9 w-px bg-blue-200" />
                <div className="h-px w-[82%] bg-blue-200" />

                <div className="grid w-full grid-cols-2 gap-3 pt-0 sm:grid-cols-4">
                  {[
                    { icon: Package, label: "Assets" },
                    { icon: ClipboardCheck, label: "Inspections" },
                    { icon: Users2, label: "Teams" },
                    { icon: ShieldCheck, label: "Compliance" },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.label}
                        className="flex flex-col items-center rounded-2xl border border-blue-100 bg-white p-4 text-center shadow-sm"
                      >
                        <Icon size={20} className="text-[#155dfc]" />
                        <span className="mt-3 text-[11px] font-semibold text-slate-700">
                          {item.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <p className="mt-8 rounded-2xl border border-blue-100 bg-blue-50/70 p-4 text-center text-xs leading-6 text-slate-600">
                A connected view of operational capabilities across different
                business environments.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-[#f7f9fc] px-6 py-24 sm:px-10 lg:px-12 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#155dfc]">
              Frequently asked questions
            </p>
            <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-[-0.045em] text-slate-950 sm:text-5xl">
              Questions about QRBuddy for your industry.
            </h2>
            <p className="mt-5 max-w-md text-sm leading-7 text-slate-500">
              Learn how QRBuddy can support different operational environments
              and help bring everyday workflows together.
            </p>

            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#155dfc] hover:text-blue-800"
            >
              Have another question?
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <details
                key={faq.question}
                className="group rounded-2xl border border-slate-200 bg-white p-6 open:border-blue-200 open:shadow-lg open:shadow-blue-950/[0.03]"
                open={index === 0}
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-sm font-semibold text-slate-900 [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition-all group-open:rotate-45 group-open:bg-blue-50 group-open:text-[#155dfc]">
                    <span className="text-lg font-normal">+</span>
                  </span>
                </summary>
                <p className="mt-4 pr-8 text-sm leading-7 text-slate-500">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      
    </main>
  );
}
