import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  TrendingUp,
} from "lucide-react";

import { modules } from "@/lib/data";
import { CTA } from "@/components/CTA";
import { JsonLd } from "@/components/JsonLd";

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

  if (!m) {
    return {};
  }

  const title = `${m.name} Software | Qrbuddy`;

  const description = `${m.description} Qrbuddy helps organizations manage ownership, workflows, SLAs, evidence, accountability and operational performance from one connected platform.`;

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
      "business operations software",
    ],
    alternates: {
      canonical: `https://www.intellisiatechnologies.com/modules/${m.slug}`,
    },
    openGraph: {
      title,
      description,
      url: `https://www.intellisiatechnologies.com/modules/${m.slug}`,
      type: "website",
      siteName: "Intellisia Technologies",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

function JsonLd({
  data,
}: {
  data: Record<string, unknown>;
}) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export default async function ModulePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const m = modules.find((x) => x.slug === slug);

  if (!m) {
    return notFound();
  }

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
      question: `Does Qrbuddy provide visibility into performance?`,
      answer:
        "Yes. Qrbuddy is designed to make operational performance visible through ownership, status, turnaround times, exceptions, evidence and analytics.",
    },
  ];

  const relatedModules = modules
    .filter((module) => module.slug !== m.slug)
    .slice(0, 4);

  return (
    <>
      {/* =========================================================
          STRUCTURED DATA
      ========================================================= */}

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: "Qrbuddy",
          applicationCategory: "BusinessApplication",
          applicationSubCategory: "Operations Management Software",
          operatingSystem: "Web",
          url: "https://www.intellisiatechnologies.com/qrbuddy",
          description:
            "Qrbuddy is an operational management platform that connects requests, workflows, SOPs, assets, audits, compliance, feedback and operational performance into one connected system.",
          provider: {
            "@type": "Organization",
            name: "Intellisia Technologies",
            url: "https://www.intellisiatechnologies.com",
          },
          featureList: modules.map((module) => module.name),
        }}
      />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: `${m.name} Software | Qrbuddy`,
          url: `https://www.intellisiatechnologies.com/modules/${m.slug}`,
          description: m.description,
          isPartOf: {
            "@type": "WebSite",
            name: "Intellisia Technologies",
            url: "https://www.intellisiatechnologies.com",
          },
          about: {
            "@type": "SoftwareApplication",
            name: "Qrbuddy",
          },
        }}
      />

      <JsonLd
        data={{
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
        }}
      />

      {/* =========================================================
          HERO
      ========================================================= */}

      <section className="relative overflow-hidden bg-gradient-to-b from-[#f5faff] via-white to-white py-14 md:py-[88px]">
        <div className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[#eaf4ff] opacity-70 blur-3xl" />

        <div className="relative mx-auto w-[calc(100%-28px)] max-w-[1180px] md:w-[calc(100%-40px)]">
          {/* Breadcrumb */}

          <nav
            aria-label="Breadcrumb"
            className="mb-7 flex flex-wrap items-center gap-2 text-[13px] text-[#738495]"
          >
            <Link
              href="/"
              className="transition hover:text-[#155eef]"
            >
              Home
            </Link>

            <span>/</span>

            <Link
              href="/qrbuddy"
              className="transition hover:text-[#155eef]"
            >
              Qrbuddy
            </Link>

            <span>/</span>

            <span className="font-medium text-[#516273]">
              {m.name}
            </span>
          </nav>

          <div className="max-w-[850px]">
            {/* Module label */}

            <span className="inline-flex items-center gap-2 rounded-full border border-[#cfe0ee] bg-[#f5faff] px-3 py-2 text-[12px] font-bold uppercase tracking-[0.08em] text-[#15519d]">
              <Icon size={14} />
              Qrbuddy Module
            </span>

            {/* Heading */}

            <h1 className="mt-5 text-[clamp(40px,6vw,70px)] font-extrabold leading-[1.02] tracking-[-0.045em] text-[#0b1b2b]">
              {m.name}
            </h1>

            <p className="mt-5 max-w-[760px] text-[18px] leading-[1.7] text-[#607083] md:text-[20px]">
              {m.short}
            </p>

            <p className="mt-4 max-w-[760px] text-[15px] leading-[1.75] text-[#738495]">
              {m.description} Qrbuddy turns this operational function into
              a structured, accountable and measurable workflow.
            </p>

            {/* CTA */}

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#155eef] px-5 py-3.5 text-sm font-bold text-white shadow-[0_10px_25px_rgba(21,94,239,0.22)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#0f4ed8]"
              >
                Request a walkthrough
                <ArrowRight size={16} />
              </Link>

              <Link
                href="/qrbuddy"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#d4e0e8] bg-white px-5 py-3.5 text-sm font-bold text-[#0b1b2b] transition duration-300 hover:-translate-y-0.5 hover:border-[#b9cbd9]"
              >
                Explore Qrbuddy
              </Link>
            </div>

            {/* Trust factors */}

            <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-[13px] font-semibold text-[#5d6e7f]">
              <span className="inline-flex items-center gap-2">
                <CheckCircle2
                  size={16}
                  className="text-[#0c9a68]"
                />
                Clear ownership
              </span>

              <span className="inline-flex items-center gap-2">
                <CheckCircle2
                  size={16}
                  className="text-[#0c9a68]"
                />
                SLA / TAT visibility
              </span>

              <span className="inline-flex items-center gap-2">
                <CheckCircle2
                  size={16}
                  className="text-[#0c9a68]"
                />
                Evidence-led execution
              </span>

              <span className="inline-flex items-center gap-2">
                <CheckCircle2
                  size={16}
                  className="text-[#0c9a68]"
                />
                Operational analytics
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          WORKFLOW
      ========================================================= */}

      <section className="py-[68px] md:py-[96px]">
        <div className="mx-auto grid w-[calc(100%-28px)] max-w-[1180px] items-center gap-10 md:w-[calc(100%-40px)] lg:grid-cols-2 lg:gap-[70px]">
          {/* Left */}

          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#cfe0ee] bg-[#f5faff] px-3 py-2 text-[12px] font-bold uppercase tracking-[0.08em] text-[#15519d]">
              How it works
            </span>

            <h2 className="mt-4 text-[clamp(32px,4vw,52px)] font-extrabold leading-[1.08] tracking-[-0.035em] text-[#0b1b2b]">
              {m.workflow}
            </h2>

            <p className="mt-5 max-w-[570px] text-[16px] leading-[1.8] text-[#607083]">
              Qrbuddy transforms operational work into a structured workflow
              where responsibility, progress, exceptions and outcomes are
              visible at every stage.
            </p>

            <div className="mt-7 flex items-center gap-3 text-sm font-semibold text-[#15519d]">
              <TrendingUp size={18} />
              Built for measurable operational improvement
            </div>
          </div>

          {/* Right */}

          <div className="relative overflow-hidden rounded-[28px] border border-[#dce7ef] bg-[#f5f9fc] p-6 shadow-[0_15px_45px_rgba(16,45,70,0.07)] md:p-8">
            <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-[#dceeff] opacity-60 blur-3xl" />

            <div className="relative">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#738495]">
                    Workflow
                  </p>

                  <p className="mt-1 text-lg font-extrabold text-[#0b1b2b]">
                    {m.name}
                  </p>
                </div>

                <div className="grid h-10 w-10 place-items-center rounded-xl bg-white text-[#155eef] shadow-sm">
                  <ClipboardCheck size={19} />
                </div>
              </div>

              <div className="grid gap-3.5">
                {m.bullets.map((bullet, index) => (
                  <div
                    key={bullet}
                    className="flex items-start gap-3 rounded-xl border border-[#e2ebf1] bg-white p-4 shadow-[0_4px_15px_rgba(16,45,70,0.03)]"
                  >
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#e1f8ef] text-[#0c8c60]">
                      <CheckCircle2 size={15} />
                    </span>

                    <div>
                      <span className="text-[13px] font-bold text-[#738495]">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <p className="mt-0.5 text-[14px] font-semibold leading-6 text-[#24374a]">
                        {bullet}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          OPERATIONAL VALUE
      ========================================================= */}

      <section className="bg-[#f6fafc] py-[68px] md:py-[96px]">
        <div className="mx-auto w-[calc(100%-28px)] max-w-[1180px] md:w-[calc(100%-40px)]">
          <div className="mx-auto mb-[44px] max-w-[780px] text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#cfe0ee] bg-white px-3 py-2 text-[12px] font-bold uppercase tracking-[0.08em] text-[#15519d]">
              Operational value
            </span>

            <h2 className="mt-4 text-[clamp(32px,4vw,52px)] font-extrabold leading-[1.08] tracking-[-0.035em] text-[#0b1b2b]">
              From task completion to measurable performance.
            </h2>

            <p className="mt-4 text-[16px] leading-[1.75] text-[#607083]">
              Qrbuddy gives teams the structure needed to move from
              disconnected tasks to visible, accountable and continuously
              improving operations.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Ownership",
                description:
                  "Make responsibility clear at every stage of the workflow.",
              },
              {
                title: "SLA / TAT",
                description:
                  "Make time visible and support escalation before delays become operational issues.",
              },
              {
                title: "Evidence",
                description:
                  "Capture the checks, actions and records needed to verify execution.",
              },
              {
                title: "Analytics",
                description:
                  "Use trends, exceptions and recurring patterns to identify operational gaps.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="group rounded-[20px] border border-[#dce6ee] bg-white p-[26px] shadow-[0_8px_30px_rgba(16,45,70,0.05)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_15px_35px_rgba(16,45,70,0.08)]"
              >
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-[#edf5ff] text-[#155eef] transition group-hover:bg-[#155eef] group-hover:text-white">
                  <CheckCircle2 size={19} />
                </div>

                <h3 className="mt-5 text-[19px] font-extrabold tracking-[-0.02em] text-[#0b1b2b]">
                  {item.title}
                </h3>

                <p className="mt-2.5 text-sm leading-[1.7] text-[#607083]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          CONNECTED OPERATIONS
      ========================================================= */}

      <section className="py-[68px] md:py-[96px]">
        <div className="mx-auto w-[calc(100%-28px)] max-w-[1180px] md:w-[calc(100%-40px)]">
          <div className="grid items-center gap-10 rounded-[30px] border border-[#dce7ef] bg-gradient-to-br from-[#f5faff] to-white p-7 md:p-10 lg:grid-cols-[1.2fr_0.8fr] lg:p-14">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#cfe0ee] bg-white px-3 py-2 text-[12px] font-bold uppercase tracking-[0.08em] text-[#15519d]">
                Connected operations
              </span>

              <h2 className="mt-4 text-[clamp(30px,4vw,48px)] font-extrabold leading-[1.08] tracking-[-0.035em] text-[#0b1b2b]">
                One operational foundation. Multiple workflows.
              </h2>

              <p className="mt-4 max-w-[650px] text-[16px] leading-[1.8] text-[#607083]">
                Qrbuddy is designed to connect operational functions across
                teams and departments so organizations can work within a
                common framework for accountability, execution and visibility.
              </p>

              <Link
                href="/qrbuddy"
                className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#155eef] transition hover:gap-3"
              >
                Explore the Qrbuddy platform
                <ArrowRight size={16} />
              </Link>
            </div>

            <div className="grid gap-3">
              {modules.slice(0, 4).map((module) => {
                const ModuleIcon = module.icon;

                return (
                  <Link
                    key={module.slug}
                    href={`/modules/${module.slug}`}
                    className="group flex items-center justify-between rounded-xl border border-[#dce6ee] bg-white px-4 py-3.5 shadow-[0_5px_18px_rgba(16,45,70,0.04)] transition duration-300 hover:-translate-y-0.5 hover:border-[#c4d8e8]"
                  >
                    <div className="flex items-center gap-3">
                      <span className="grid h-9 w-9 place-items-center rounded-lg bg-[#edf5ff] text-[#155eef]">
                        <ModuleIcon size={17} />
                      </span>

                      <span className="text-[13px] font-bold text-[#24374a]">
                        {module.name}
                      </span>
                    </div>

                    <ArrowRight
                      size={16}
                      className="text-[#8a9aaa] transition group-hover:translate-x-1 group-hover:text-[#155eef]"
                    />
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          FAQ
      ========================================================= */}

      <section className="bg-[#f6fafc] py-[68px] md:py-[96px]">
        <div className="mx-auto w-[calc(100%-28px)] max-w-[900px] md:w-[calc(100%-40px)]">
          <div className="mb-10 text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#cfe0ee] bg-white px-3 py-2 text-[12px] font-bold uppercase tracking-[0.08em] text-[#15519d]">
              FAQs
            </span>

            <h2 className="mt-4 text-[clamp(32px,4vw,48px)] font-extrabold leading-[1.08] tracking-[-0.035em] text-[#0b1b2b]">
              Frequently asked questions
            </h2>
          </div>

          <div className="grid gap-3">
            {faqItems.map((item) => (
              <details
                key={item.question}
                className="group rounded-2xl border border-[#dce6ee] bg-white px-5 py-4 shadow-[0_5px_20px_rgba(16,45,70,0.03)]"
              >
                <summary className="cursor-pointer list-none pr-8 text-[15px] font-bold text-[#0b1b2b] marker:hidden">
                  <div className="flex items-center justify-between gap-4">
                    <span>{item.question}</span>

                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#f0f5f9] text-[#607083] transition group-open:rotate-45">
                      <span className="text-xl font-normal leading-none">
                        +
                      </span>
                    </span>
                  </div>
                </summary>

                <p className="mt-4 max-w-[760px] text-sm leading-[1.75] text-[#607083]">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          RELATED MODULES
      ========================================================= */}

      <section className="py-[68px] md:py-[96px]">
        <div className="mx-auto w-[calc(100%-28px)] max-w-[1180px] md:w-[calc(100%-40px)]">
          <div className="mb-9 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#cfe0ee] bg-[#f5faff] px-3 py-2 text-[12px] font-bold uppercase tracking-[0.08em] text-[#15519d]">
                Explore more
              </span>

              <h2 className="mt-4 text-[clamp(30px,4vw,44px)] font-extrabold leading-[1.08] tracking-[-0.035em] text-[#0b1b2b]">
                Other Qrbuddy modules
              </h2>
            </div>

            <Link
              href="/qrbuddy"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#155eef]"
            >
              View all modules
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {relatedModules.map((module) => {
              const ModuleIcon = module.icon;

              return (
                <Link
                  key={module.slug}
                  href={`/modules/${module.slug}`}
                  className="group rounded-[20px] border border-[#dce6ee] bg-white p-5 shadow-[0_8px_30px_rgba(16,45,70,0.04)] transition duration-300 hover:-translate-y-1 hover:border-[#c5d8e8] hover:shadow-[0_14px_35px_rgba(16,45,70,0.08)]"
                >
                  <div className="flex items-center justify-between">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#edf5ff] text-[#155eef]">
                      <ModuleIcon size={18} />
                    </span>

                    <ArrowRight
                      size={17}
                      className="text-[#91a0ad] transition group-hover:translate-x-1 group-hover:text-[#155eef]"
                    />
                  </div>

                  <h3 className="mt-5 text-[16px] font-extrabold leading-tight text-[#0b1b2b]">
                    {module.name}
                  </h3>

                  <p className="mt-2 text-[13px] leading-[1.65] text-[#738495]">
                    {module.short}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================
          CTA
      ========================================================= */}

      <CTA />
    </>
  );
}