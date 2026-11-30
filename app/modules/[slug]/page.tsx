
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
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
  FileCheck2,
  Layers3,
  LockKeyhole,
  MoveUpRight,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Workflow,
  Zap,
} from "lucide-react";

import { modules } from "@/lib/data";
import { CTA } from "@/components/CTA";

const SITE_URL = "https://resources.qrbuddy.in";

export function generateStaticParams() {
  return modules.map((m) => ({
    slug: m.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const m = modules.find((x) => x.slug === slug);

  if (!m) return {};

  const title = `${m.name} Software | Qrbuddy`;
  const description = `${m.description} Manage workflows, responsibilities, operational activities, evidence and performance with Qrbuddy's connected operations platform.`;

  return {
    title,
    description,
    keywords: [
      ...m.keywords,
      `${m.name} software`,
      `${m.name} management software`,
      `${m.name} platform`,
      `${m.name} workflow software`,
      `${m.name} automation`,
      `Qrbuddy ${m.name}`,
      "operational management software",
      "workflow management software",
      "business operations platform",
      "enterprise operations software",
    ],
    alternates: {
      canonical: `${SITE_URL}/modules/${m.slug}`,
    },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}/modules/${m.slug}`,
      type: "website",
      siteName: "Qrbuddy",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-[#155DFC]/15 bg-[#155DFC]/[0.055] px-4 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#155DFC]">
      <span className="h-1.5 w-1.5 rounded-full bg-[#155DFC]" />
      {children}
    </div>
  );
}

function SectionHeading({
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
      <h2 className="mt-6 text-[clamp(34px,4.5vw,56px)] font-bold leading-[1.08] tracking-[-0.055em] text-[#101B32]">
        {title}
      </h2>
      <p className="mx-auto mt-5 max-w-[690px] text-[15px] leading-[1.9] text-slate-500 sm:text-[17px]">
        {description}
      </p>
    </div>
  );
}

function ProductPreview({
  name,
  bullets,
}: {
  name: string;
  bullets: string[];
}) {
  const previewItems = bullets.slice(0, 4);

  return (
    <div className="relative mx-auto w-full max-w-[560px]">
      <div className="absolute -inset-10 rounded-full bg-[#155DFC]/10 blur-[90px]" />

      <div className="relative rounded-[28px] border border-white bg-white p-3 shadow-[0_35px_100px_-35px_rgba(21,93,252,0.32)] sm:p-5">
        <div className="flex items-center justify-between border-b border-slate-100 px-2 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#155DFC] text-white shadow-lg shadow-blue-200">
              <Layers3 size={20} />
            </div>
            <div>
              <p className="text-sm font-bold text-[#101B32]">
                Qrbuddy Workspace
              </p>
              <p className="mt-1 text-[10px] text-slate-400">
                Connected operations platform
              </p>
            </div>
          </div>

          <span className="rounded-full bg-blue-50 px-3 py-1.5 text-[10px] font-bold text-[#155DFC]">
            Live workspace
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2 py-4 sm:gap-3">
          {[
            { label: "Ownership", value: "Assigned", icon: Target },
            { label: "Workflow", value: "Structured", icon: Workflow },
            { label: "Performance", value: "Visible", icon: Activity },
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
                {name} workflow
              </p>
              <p className="mt-1 text-[10px] text-slate-400">
                Illustrative workspace preview
              </p>
            </div>
            <ClipboardCheck size={18} className="text-[#155DFC]" />
          </div>

          <div className="space-y-3">
            {previewItems.map((item, index) => (
              <div
                key={item}
                className="flex items-center gap-3 rounded-xl border border-slate-100 p-3"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#155DFC]">
                  {index === 0 ? (
                    <FileCheck2 size={17} />
                  ) : index === 1 ? (
                    <Target size={17} />
                  ) : index === 2 ? (
                    <Clock3 size={17} />
                  ) : (
                    <CheckCircle2 size={17} />
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold text-slate-700">
                    {item}
                  </p>
                  <p className="mt-1 text-[10px] text-slate-400">
                    Workflow activity
                  </p>
                </div>

                <CheckCircle2 size={16} className="shrink-0 text-[#155DFC]" />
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
              <p className="text-xs font-bold">Connected operations</p>
              <p className="mt-1 text-[10px] text-white/55">
                Ownership · Execution · Visibility
              </p>
            </div>
            <ArrowUpRight size={18} className="ml-auto text-blue-200" />
          </div>
        </div>
      </div>

      <div className="absolute -right-3 top-16 hidden rounded-2xl border border-white bg-white p-3 shadow-xl sm:block sm:-right-7">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-[#155DFC]">
            <ShieldCheck size={18} />
          </div>
          <div>
            <p className="text-[11px] font-bold text-slate-800">
              Clear accountability
            </p>
            <p className="text-[10px] text-slate-400">
              Defined ownership
            </p>
          </div>
        </div>
      </div>

      <div className="absolute -bottom-5 -left-3 hidden rounded-2xl border border-white bg-white p-3 shadow-xl sm:block sm:-left-7">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-[#155DFC]">
            <BarChart3 size={18} />
          </div>
          <div>
            <p className="text-[11px] font-bold text-slate-800">
              Performance visibility
            </p>
            <p className="text-[10px] text-slate-400">
              Operational insights
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default async function ModulePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const m = modules.find((x) => x.slug === slug);

  if (!m) return notFound();

  const Icon = m.icon;

  const faqItems = [
    {
      question: `What is ${m.name.toLowerCase()} software?`,
      answer: `${m.name} software helps organizations structure, manage and monitor the operational processes associated with this function. Qrbuddy connects the workflow with ownership, time-based performance, evidence and analytics.`,
    },
    {
      question: `How does Qrbuddy support ${m.name.toLowerCase()}?`,
      answer:
        "Qrbuddy provides a structured operational workflow that helps teams assign responsibility, track progress, manage exceptions and maintain a reliable record of execution.",
    },
    {
      question: `Can this module connect with other Qrbuddy workflows?`,
      answer:
        "Yes. Qrbuddy is designed as a connected operational platform. Modules can work together so teams can manage related processes through a common operating model instead of relying on disconnected point solutions.",
    },
    {
      question: `Who can use the ${m.name.toLowerCase()} module?`,
      answer:
        "The module can be configured for different teams, departments and operational environments. Workflows, responsibilities, SLAs, checklists and reporting can be adapted to the organization's operating model.",
    },
    {
      question: "Does Qrbuddy provide visibility into performance?",
      answer:
        "Qrbuddy is designed to make operational performance visible through ownership, status, turnaround times, exceptions, evidence and analytics.",
    },
  ];

  const relatedModules = modules
    .filter((module) => module.slug !== m.slug)
    .slice(0, 4);

  const featureCards = [
    {
      title: "Clear Ownership",
      description:
        "Establish accountability by defining responsibilities and ownership throughout operational workflows.",
      icon: Target,
    },
    {
      title: "SLA / TAT Visibility",
      description:
        "Monitor time-based performance and help teams identify pending activities and operational delays.",
      icon: Clock3,
    },
    {
      title: "Evidence-Led Execution",
      description:
        "Maintain relevant activity information, supporting records and execution history.",
      icon: FileCheck2,
    },
    {
      title: "Operational Analytics",
      description:
        "Gain visibility into progress, recurring exceptions and performance patterns.",
      icon: BarChart3,
    },
  ];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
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
        name: "Qrbuddy",
        item: `${SITE_URL}/qrbuddy`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: m.name,
        item: `${SITE_URL}/modules/${m.slug}`,
      },
    ],
  };

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: "Qrbuddy",
          applicationCategory: "BusinessApplication",
          applicationSubCategory: "Operations Management Software",
          operatingSystem: "Web",
          url: SITE_URL,
          description:
            "Qrbuddy is an operational management platform that connects requests, workflows, SOPs, assets, audits, compliance, feedback and operational performance.",
          provider: {
            "@type": "Organization",
            name: "Intellisia Technologies",
            url: "https://www.https://resources.qrbuddy.in",
          },
          featureList: modules.map((module) => module.name),
        }}
      />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: `${m.name} Software | Qrbuddy`,
          url: `${SITE_URL}/modules/${m.slug}`,
          description: m.description,
          isPartOf: {
            "@type": "WebSite",
            name: "Qrbuddy",
            url: SITE_URL,
          },
          about: {
            "@type": "SoftwareApplication",
            name: "Qrbuddy",
          },
        }}
      />

      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={faqSchema} />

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
              <nav
                aria-label="Breadcrumb"
                className="mb-7 flex flex-wrap items-center gap-2 text-xs font-medium text-slate-400"
              >
                <Link href="/" className="transition hover:text-[#155DFC]">
                  Home
                </Link>
                <ChevronRight size={13} />
                <Link
                  href="/qrbuddy"
                  className="transition hover:text-[#155DFC]"
                >
                  Qrbuddy
                </Link>
                <ChevronRight size={13} />
                <span className="text-[#101B32]">{m.name}</span>
              </nav>

              <Eyebrow>
                <Icon size={13} />
                Qrbuddy Operational Module
              </Eyebrow>

              <h1 className="mt-7 max-w-[720px] text-[clamp(43px,5.5vw,72px)] font-bold leading-[1.04] tracking-[-0.06em] text-[#101B32]">
                {m.name}
                <span className="mt-2 block bg-gradient-to-r from-[#155DFC] via-[#3980FF] to-[#60A5FA] bg-clip-text text-transparent">
                  Made more connected.
                </span>
              </h1>

              <p className="mt-7 max-w-[620px] text-[16px] leading-[1.9] text-slate-600 sm:text-[18px]">
                {m.short}
              </p>

              <p className="mt-4 max-w-[620px] text-[14px] leading-[1.9] text-slate-500 sm:text-[15px]">
                {m.description} Qrbuddy transforms this operational function
                into a structured, accountable and measurable workflow,
                helping teams connect execution, ownership and performance.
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
                  href="/qrbuddy"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white/90 px-7 py-4 text-sm font-bold text-[#101B32] transition hover:-translate-y-1 hover:border-[#155DFC]/40 hover:text-[#155DFC]"
                >
                  Explore Qrbuddy
                  <ArrowUpRight size={16} />
                </Link>
              </div>

              <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-slate-200/80 pt-7 text-xs font-semibold text-slate-500">
                {[
                  "Clear ownership",
                  "SLA / TAT visibility",
                  "Evidence-led execution",
                  "Operational analytics",
                ].map((item) => (
                  <span key={item} className="flex items-center gap-2">
                    <CheckCircle2 size={15} className="text-[#155DFC]" />
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="relative px-2 py-5 sm:px-7 lg:px-0">
              <ProductPreview name={m.name} bullets={m.bullets} />
            </div>
          </div>

          <div className="border-t border-[#155DFC]/10 bg-white/75">
            <div className="mx-auto grid max-w-[1280px] grid-cols-2 gap-5 px-5 py-7 sm:grid-cols-4 sm:px-8">
              {[
                ["OWNERSHIP", "Clear responsibilities"],
                ["WORKFLOW", "Structured execution"],
                ["VISIBILITY", "Progress monitoring"],
                ["PERFORMANCE", "Operational insights"],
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

        {/* WORKFLOW */}

        <section className="px-5 py-24 sm:px-8 lg:py-32">
          <div className="mx-auto grid max-w-[1280px] items-center gap-14 lg:grid-cols-[0.95fr_1.05fr]">

            <div>
              <Eyebrow>How it works</Eyebrow>

              <h2 className="mt-6 text-[clamp(34px,4vw,52px)] font-bold leading-[1.1] tracking-[-0.05em] text-[#101B32]">
                Transform everyday activities into{" "}
                <span className="text-[#155DFC]">
                  structured workflows.
                </span>
              </h2>

              <p className="mt-6 text-[15px] leading-[1.9] text-slate-500 sm:text-base">
                {m.workflow} Qrbuddy brings structure to operational work
                through defined responsibilities, trackable activities and
                greater visibility into execution.
              </p>

              <div className="mt-9 space-y-5">
                {[
                  "Define responsibilities and operational requirements.",
                  "Coordinate activities across teams and departments.",
                  "Monitor progress, exceptions and completion.",
                  "Review performance and identify improvement opportunities.",
                ].map((item, index) => (
                  <div key={item} className="flex items-start gap-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#155DFC]/[0.08] text-xs font-bold text-[#155DFC]">
                      0{index + 1}
                    </span>
                    <p className="pt-1 text-sm leading-6 text-slate-600">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative overflow-hidden rounded-[30px] border border-slate-100 bg-[#F5F8FF] p-5 sm:p-8">
              <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#155DFC]/[0.08] blur-[60px]" />

              <div className="relative">
                <div className="mb-7 flex items-center justify-between">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#155DFC]">
                      Workflow overview
                    </p>
                    <h3 className="mt-2 text-xl font-bold text-[#101B32]">
                      {m.name}
                    </h3>
                  </div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#155DFC] shadow-sm">
                    <ClipboardCheck size={20} />
                  </div>
                </div>

                <div className="space-y-3">
                  {m.bullets.map((bullet, index) => (
                    <div
                      key={bullet}
                      className="group flex items-center gap-4 rounded-2xl border border-slate-100 bg-white p-4 transition duration-300 hover:-translate-y-0.5 hover:border-[#155DFC]/20 hover:shadow-md"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#155DFC]/[0.07] text-sm font-bold text-[#155DFC]">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <p className="flex-1 text-sm font-semibold leading-6 text-slate-700">
                        {bullet}
                      </p>

                      <CheckCircle2
                        size={17}
                        className="shrink-0 text-[#155DFC]"
                      />
                    </div>
                  ))}
                </div>

                <div className="mt-5 rounded-2xl bg-[#101B32] p-5 text-white">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-blue-300">
                      <Activity size={19} />
                    </div>
                    <div>
                      <p className="text-sm font-bold">
                        Operational performance
                      </p>
                      <p className="mt-1 text-xs text-white/55">
                        Connected execution and visibility
                      </p>
                    </div>
                    <TrendingUp size={19} className="ml-auto text-blue-300" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* VALUE */}

        <section className="relative overflow-hidden bg-[#F5F8FF] px-5 py-24 sm:px-8 lg:py-32">
          <div className="absolute -right-40 top-0 h-[450px] w-[450px] rounded-full bg-[#155DFC]/[0.07] blur-[100px]" />

          <div className="relative mx-auto max-w-[1280px]">
            <SectionHeading
              eyebrow="Operational value"
              title={
                <>
                  More than task completion.{" "}
                  <span className="text-[#155DFC]">
                    A better way to operate.
                  </span>
                </>
              }
              description="Qrbuddy gives teams a connected operational foundation to coordinate responsibilities, monitor execution and make business processes more visible."
            />

            <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {featureCards.map((item, index) => (
                <div
                  key={item.title}
                  className="group relative overflow-hidden rounded-[24px] border border-white bg-white p-7 shadow-[0_10px_35px_-25px_rgba(16,40,90,0.25)] transition duration-300 hover:-translate-y-2 hover:border-[#155DFC]/25 hover:shadow-[0_25px_65px_-35px_rgba(21,93,252,0.35)]"
                >
                  <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#155DFC]/[0.035] transition duration-500 group-hover:scale-150" />

                  <div className="relative flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#155DFC]/[0.08] text-[#155DFC] transition duration-300 group-hover:bg-[#155DFC] group-hover:text-white">
                      <item.icon size={21} />
                    </div>
                    <span className="text-xs font-bold text-slate-300">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="relative mt-8 text-lg font-bold text-[#101B32]">
                    {item.title}
                  </h3>

                  <p className="relative mt-3 text-sm leading-7 text-slate-500">
                    {item.description}
                  </p>

                  <div className="relative mt-7 flex items-center gap-2 text-xs font-bold text-[#155DFC]">
                    <span>Operational advantage</span>
                    <ArrowUpRight
                      size={15}
                      className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONNECTED PLATFORM */}

        <section className="relative overflow-hidden bg-[#0B1730] px-5 py-24 text-white sm:px-8 lg:py-32">
          <div className="absolute -right-48 -top-40 h-[550px] w-[550px] rounded-full bg-[#155DFC]/20 blur-[110px]" />
          <div className="absolute -bottom-48 -left-40 h-[450px] w-[450px] rounded-full bg-[#3980FF]/10 blur-[100px]" />

          <div className="relative mx-auto max-w-[1280px]">
            <div className="grid items-end gap-10 lg:grid-cols-[1fr_0.8fr]">
              <div>
                <Eyebrow>Connected operations ecosystem</Eyebrow>

                <h2 className="mt-6 max-w-[700px] text-[clamp(35px,4.5vw,56px)] font-bold leading-[1.1] tracking-[-0.05em] text-white">
                  One operational foundation.{" "}
                  <span className="text-[#72A8FF]">
                    Multiple connected workflows.
                  </span>
                </h2>
              </div>

              <p className="max-w-[460px] text-[15px] leading-8 text-slate-400">
                Qrbuddy connects operational functions across teams and
                departments, helping organisations work within a common
                framework for accountability, execution and visibility.
              </p>
            </div>

            <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {modules.slice(0, 4).map((module, index) => {
                const ModuleIcon = module.icon;

                return (
                  <Link
                    key={module.slug}
                    href={`/modules/${module.slug}`}
                    className="group rounded-[22px] border border-white/10 bg-white/[0.045] p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-400/40 hover:bg-white/[0.09]"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#155DFC]/20 text-[#80AEFF]">
                        <ModuleIcon size={21} />
                      </div>
                      <ArrowUpRight
                        size={18}
                        className="text-white/30 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-blue-300"
                      />
                    </div>

                    <p className="mt-7 text-[10px] font-bold tracking-[0.16em] text-blue-300">
                      MODULE 0{index + 1}
                    </p>

                    <h3 className="mt-2 text-lg font-bold text-white">
                      {module.name}
                    </h3>

                    <p className="mt-3 line-clamp-3 text-sm leading-7 text-slate-400">
                      {module.short}
                    </p>
                  </Link>
                );
              })}
            </div>

            <div className="mt-10 flex flex-col items-center justify-between gap-5 rounded-[24px] border border-white/10 bg-white/[0.045] p-7 sm:flex-row sm:p-9">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-300">
                  The Qrbuddy platform
                </p>
                <h3 className="mt-2 text-xl font-bold sm:text-2xl">
                  Connect your entire operational ecosystem.
                </h3>
              </div>

              <Link
                href="/qrbuddy"
                className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-[#155DFC] transition hover:-translate-y-1 hover:bg-blue-50"
              >
                Explore Qrbuddy <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>

        {/* FAQ */}

        <section className="bg-[#F5F8FF] px-5 py-24 sm:px-8 lg:py-32">
          <div className="mx-auto grid max-w-[1280px] gap-14 lg:grid-cols-[0.75fr_1.25fr]">
            <div>
              <Eyebrow>Frequently asked questions</Eyebrow>

              <h2 className="mt-6 text-[clamp(32px,4vw,48px)] font-bold leading-[1.1] tracking-[-0.05em] text-[#101B32]">
                Everything you need to know about{" "}
                <span className="text-[#155DFC]">{m.name}.</span>
              </h2>

              <p className="mt-6 text-[15px] leading-8 text-slate-500">
                Learn how Qrbuddy helps teams structure workflows, manage
                responsibilities and improve operational visibility.
              </p>

              <div className="mt-8 rounded-2xl border border-[#155DFC]/10 bg-white p-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#155DFC]/[0.08] text-[#155DFC]">
                    <ShieldCheck size={19} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#101B32]">
                      Explore Qrbuddy
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Discover the connected platform.
                    </p>
                  </div>
                </div>

                <Link
                  href="/contact"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#155DFC]"
                >
                  Talk to our team <ArrowUpRight size={16} />
                </Link>
              </div>
            </div>

            <div className="divide-y divide-[#DCE6F5] border-y border-[#DCE6F5]">
              {faqItems.map((item, index) => (
                <details key={item.question} className="group py-6">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-5 marker:hidden">
                    <span className="flex gap-4 text-[15px] font-bold leading-6 text-[#101B32] sm:text-base">
                      <span className="pt-0.5 text-xs font-bold text-[#155DFC]">
                        0{index + 1}
                      </span>
                      {item.question}
                    </span>

                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-[#155DFC] transition duration-300 group-open:rotate-45 group-open:bg-[#155DFC] group-open:text-white">
                      <span className="text-xl leading-none">+</span>
                    </span>
                  </summary>

                  <p className="mt-5 pl-9 text-sm leading-8 text-slate-500">
                    {item.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* RELATED MODULES */}

        <section className="px-5 py-24 sm:px-8 lg:py-28">
          <div className="mx-auto max-w-[1280px]">
            <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <div>
                <Eyebrow>Explore more</Eyebrow>

                <h2 className="mt-5 text-[clamp(32px,4vw,46px)] font-bold leading-[1.1] tracking-[-0.05em] text-[#101B32]">
                  More ways to manage operations.
                </h2>

                <p className="mt-4 max-w-[600px] text-sm leading-7 text-slate-500">
                  Discover other Qrbuddy modules designed to bring different
                  operational functions into one connected platform.
                </p>
              </div>

              <Link
                href="/qrbuddy"
                className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-[#155DFC] transition hover:gap-3"
              >
                View all modules <ArrowRight size={16} />
              </Link>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {relatedModules.map((module) => {
                const ModuleIcon = module.icon;

                return (
                  <Link
                    key={module.slug}
                    href={`/modules/${module.slug}`}
                    className="group rounded-[22px] border border-slate-100 bg-white p-6 shadow-[0_10px_35px_-25px_rgba(16,40,90,0.3)] transition duration-300 hover:-translate-y-1.5 hover:border-[#155DFC]/25 hover:shadow-[0_25px_60px_-35px_rgba(21,93,252,0.3)]"
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#155DFC]/[0.08] text-[#155DFC]">
                        <ModuleIcon size={19} />
                      </span>

                      <ArrowUpRight
                        size={18}
                        className="text-slate-300 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#155DFC]"
                      />
                    </div>

                    <h3 className="mt-7 text-base font-bold text-[#101B32]">
                      {module.name}
                    </h3>

                    <p className="mt-3 line-clamp-3 text-sm leading-7 text-slate-500">
                      {module.short}
                    </p>

                    <span className="mt-6 inline-flex items-center gap-2 text-xs font-bold text-[#155DFC]">
                      Explore module <ArrowRight size={14} />
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* FINAL CTA */}

        <section className="px-5 pb-24 sm:px-8 lg:pb-32">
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
                <Sparkles size={25} />
              </div>

              <p className="mt-7 text-[11px] font-bold uppercase tracking-[0.2em] text-blue-300">
                Operate with greater clarity
              </p>

              <h2 className="mt-5 text-[clamp(34px,4.5vw,54px)] font-bold leading-[1.1] tracking-[-0.045em] text-white">
                Bring your operations together with Qrbuddy.
              </h2>

              <p className="mx-auto mt-6 max-w-[650px] text-[15px] leading-8 text-white/60 sm:text-base">
                Discover a more connected way to manage workflows,
                responsibilities and operational performance across your
                organisation.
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
                  href="/qrbuddy"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 px-8 py-4 text-sm font-bold text-white transition hover:bg-white/10"
                >
                  Explore Qrbuddy <ArrowUpRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </section>

        
      </main>
    </>
  );
}
