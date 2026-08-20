import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  Clock3,
  FileCheck2,
  Gauge,
  Layers3,
  ShieldCheck,
  Target,
  Workflow,
} from "lucide-react";

import { modules } from "@/lib/data";
import { CTA } from "@/components/CTA";

export function generateStaticParams() {
  return modules.map((m) => ({
    slug: m.slug,
  }));
}

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;

  const m = modules.find((x) => x.slug === slug);

  if (!m) {
    return {};
  }

  const title = `${m.name} for Hospitals | Qrbuddy`;
  const description =
    m.description.length > 155
      ? m.description.slice(0, 152) + "..."
      : m.description;

  return {
    title,
    description,
    keywords: [
      ...m.keywords,
      `${m.name} software`,
      `${m.name} management software`,
      `${m.name} hospital software`,
      `hospital ${m.name.toLowerCase()}`,
      `Qrbuddy ${m.name}`,
    ],
    alternates: {
      canonical: `/modules/${m.slug}`,
    },
    openGraph: {
      title,
      description,
      type: "website",
      url: `/modules/${m.slug}`,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function ModulePage({ params }: PageProps) {
  const { slug } = await params;

  const m = modules.find((x) => x.slug === slug);

  if (!m) {
    notFound();
  }

  const Icon = m.icon;

  const relatedModules = modules
    .filter((item) => item.slug !== m.slug)
    .slice(0, 3);

  const faqItems = [
    {
      question: `What is ${m.name.toLowerCase()} software for hospitals?`,
      answer: `${m.name} software helps hospitals structure, manage and monitor the operational processes associated with this function. Qrbuddy connects the workflow with ownership, time-based performance, evidence and analytics.`,
    },
    {
      question: `How does Qrbuddy support ${m.name.toLowerCase()}?`,
      answer:
        "Qrbuddy provides a structured operational workflow so teams can assign responsibility, track progress, manage exceptions and maintain a record of execution.",
    },
    {
      question: `Can this module work with other hospital operations?`,
      answer:
        "Yes. Qrbuddy is designed as a connected operational platform. The module can work alongside other workflows so departments do not have to operate completely separate point solutions.",
    },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `https://www.intellisiatechnologies.com/modules/${m.slug}`,
        url: `https://www.intellisiatechnologies.com/modules/${m.slug}`,
        name: `${m.name} for Hospitals | Qrbuddy`,
        description: m.description,
        isPartOf: {
          "@type": "WebSite",
          name: "Intellisia Technologies",
          url: "https://www.intellisiatechnologies.com",
        },
      },
      {
        "@type": "SoftwareApplication",
        name: "Qrbuddy",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "Hospital operational management software connecting workflows, SOPs, assets, audits, feedback and compliance.",
        url: "https://www.intellisiatechnologies.com/qrbuddy",
        brand: {
          "@type": "Brand",
          name: "Qrbuddy",
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://www.intellisiatechnologies.com/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Qrbuddy",
            item: "https://www.intellisiatechnologies.com/qrbuddy",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: m.name,
            item: `https://www.intellisiatechnologies.com/modules/${m.slug}`,
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: faqItems.map((faq) => ({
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
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd),
        }}
      />

      <main className="overflow-hidden bg-white">

        {/* ============================================================ */}
        {/* HERO */}
        {/* ============================================================ */}

        <section className="relative overflow-hidden border-b border-slate-100 bg-[#f5f9fd]">

          <div className="absolute -left-40 top-0 h-[420px] w-[420px] rounded-full bg-blue-100/50 blur-3xl" />

          <div className="absolute -right-40 bottom-[-120px] h-[420px] w-[420px] rounded-full bg-cyan-100/40 blur-3xl" />

          <div className="relative mx-auto max-w-[1180px] px-5 pb-16 pt-8 sm:px-8 lg:px-0 lg:pb-24 lg:pt-10">

           


            <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">

              {/* Hero copy */}

              <div>

                <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.14em] text-blue-700 shadow-sm">

                  <Icon className="h-3.5 w-3.5" />

                  Qrbuddy Module

                </div>


                <h1 className="mt-6 max-w-3xl text-4xl font-extrabold leading-[1.04] tracking-[-0.05em] text-[#0b1b2b] sm:text-5xl lg:text-6xl">

                  {m.short}

                </h1>


                <p className="mt-6 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">

                  {m.description}

                </p>


                {/* Trust factors */}

                <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3 text-xs font-semibold text-slate-600">

                  <span className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-blue-600" />
                    Clear ownership
                  </span>

                  <span className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-blue-600" />
                    SLA / TAT visibility
                  </span>

                  <span className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-blue-600" />
                    Evidence
                  </span>

                  <span className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-blue-600" />
                    Analytics
                  </span>

                </div>


                {/* CTAs */}

                <div className="mt-8 flex flex-wrap gap-3">

                  <Link
                    href="/contact"
                    className="group inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-md font-bold text-white shadow-[0_12px_30px_rgba(37,99,235,0.2)] transition hover:-translate-y-0.5 hover:bg-blue-700"
                  >
                    Request a walkthrough

                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>

                  <Link
                    href="/qrbuddy"
                    className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-md font-bold text-slate-700 transition hover:-translate-y-0.5 hover:border-blue-200 hover:text-blue-600"
                  >
                    Explore Qrbuddy
                  </Link>

                </div>

              </div>


              {/* Product visual */}

              <div className="relative">

                <div className="absolute -inset-5 rounded-[32px] bg-blue-100/50 blur-2xl" />

                <div className="relative rounded-[26px] border border-slate-200 bg-white p-5 shadow-[0_25px_70px_rgba(15,23,42,0.11)] sm:p-6">

                  <div className="flex items-center justify-between border-b border-slate-100 pb-4">

                    <div className="flex items-center gap-3">

                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                        <Icon className="h-5 w-5" />
                      </div>

                      <div>

                        <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-blue-600">
                          Qrbuddy
                        </p>

                        <p className="mt-1 text-md font-bold text-[#0b1b2b]">
                          {m.name}
                        </p>

                      </div>

                    </div>

                    <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[9px] font-bold text-emerald-600">
                      Operational
                    </span>

                  </div>


                  {/* Dashboard metrics */}

                  <div className="mt-5 grid grid-cols-2 gap-3">

                    <MiniMetric
                      icon={Target}
                      label="Ownership"
                      value="Clear"
                    />

                    <MiniMetric
                      icon={Clock3}
                      label="SLA / TAT"
                      value="Tracked"
                    />

                    <MiniMetric
                      icon={FileCheck2}
                      label="Evidence"
                      value="Recorded"
                    />

                    <MiniMetric
                      icon={BarChart3}
                      label="Analytics"
                      value="Visible"
                    />

                  </div>


                  {/* Workflow card */}

                  <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-4">

                    <div className="flex items-center justify-between">

                      <div>

                        <p className="text-[9px] font-bold uppercase tracking-[0.12em] text-slate-400">
                          Workflow status
                        </p>

                        <p className="mt-1 text-md font-bold text-[#0b1b2b]">
                          Work in progress
                        </p>

                      </div>

                      <Gauge className="h-5 w-5 text-blue-600" />

                    </div>


                    <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-200">

                      <div className="h-full w-[78%] rounded-full bg-blue-600" />

                    </div>


                    <div className="mt-3 flex justify-between text-[9px] font-semibold text-slate-400">

                      <span>Assigned</span>
                      <span>In progress</span>
                      <span>Verified</span>

                    </div>

                  </div>


                  {/* Operational insight */}

                  <div className="mt-4 flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4">

                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />

                    <div>

                      <p className="text-xs font-bold text-[#0b1b2b]">
                        Operational visibility
                      </p>

                      <p className="mt-1 text-[10px] leading-5 text-slate-500">
                        Connect execution with ownership, evidence and
                        performance.
                      </p>

                    </div>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </section>


        {/* ============================================================ */}
        {/* OVERVIEW */}
        {/* ============================================================ */}

        <section className="mx-auto max-w-[1180px] px-5 py-20 sm:px-8 lg:py-28">

          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">

            <div>

              <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-blue-600">
                Why this module matters
              </div>

              <h2 className="mt-4 text-3xl font-extrabold leading-[1.08] tracking-[-0.04em] text-[#0b1b2b] sm:text-4xl">
                Make the work visible from request to completion.
              </h2>

            </div>


            <div>

              <p className="text-base leading-7 text-slate-600">
                {m.description}
              </p>

              <p className="mt-5 text-md leading-7 text-slate-500">
                A structured digital workflow can help teams move away from
                disconnected follow-ups and create a consistent operational
                record. With Qrbuddy, this module can connect with related
                hospital processes instead of functioning as an isolated
                system.
              </p>

            </div>

          </div>

        </section>


        {/* ============================================================ */}
        {/* HOW IT WORKS */}
        {/* ============================================================ */}

        <section className="border-y border-slate-100 bg-[#f6fafc]">

          <div className="mx-auto max-w-[1180px] px-5 py-20 sm:px-8 lg:py-28">

            <div className="mx-auto max-w-3xl text-center">

              <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.14em] text-blue-700">

                <Workflow className="h-3.5 w-3.5" />

                How it works

              </div>

              <h2 className="mt-5 text-3xl font-extrabold tracking-[-0.04em] text-[#0b1b2b] sm:text-4xl">
                {m.workflow}
              </h2>

              <p className="mx-auto mt-5 max-w-2xl text-md leading-7 text-slate-600 sm:text-base">
                A structured workflow makes ownership visible, keeps
                time-bound work moving and creates a record that can be
                reviewed and improved.
              </p>

            </div>


            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

              {m.bullets.map((bullet, index) => (

                <div
                  key={bullet}
                  className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_8px_30px_rgba(15,23,42,0.035)] transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_18px_45px_rgba(15,23,42,0.07)]"
                >

                  <div className="flex items-center justify-between">

                    <span className="text-[10px] font-extrabold tracking-widest text-blue-600">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <CheckCircle2 className="h-5 w-5 text-emerald-500 transition group-hover:scale-110" />

                  </div>

                  <p className="mt-7 text-md font-bold leading-6 text-[#0b1b2b]">
                    {bullet}
                  </p>

                </div>

              ))}

            </div>

          </div>

        </section>


        {/* ============================================================ */}
        {/* OPERATIONAL VALUE */}
        {/* ============================================================ */}

        <section className="mx-auto max-w-[1180px] px-5 py-20 sm:px-8 lg:py-28">

          <div className="mx-auto max-w-3xl text-center">

            <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-blue-600">
              Operational value
            </div>

            <h2 className="mt-4 text-3xl font-extrabold tracking-[-0.04em] text-[#0b1b2b] sm:text-4xl">
              From task completion to measurable performance.
            </h2>

            <p className="mt-5 text-md leading-7 text-slate-500 sm:text-base">
              Because this module shares Qrbuddy&apos;s common operational
              foundation, it can connect with other hospital workflows rather
              than operating as a separate point solution.
            </p>

          </div>


          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">

            <ValueCard
              icon={Target}
              title="Ownership"
              text="Make responsibility clear at each step of the workflow."
            />

            <ValueCard
              icon={Clock3}
              title="SLA / TAT"
              text="Make time visible and support escalation before delays become service issues."
            />

            <ValueCard
              icon={FileCheck2}
              title="Evidence"
              text="Capture checks, actions or records needed to verify execution."
            />

            <ValueCard
              icon={BarChart3}
              title="Analytics"
              text="Use trends and recurring exceptions to identify operational gaps."
            />

          </div>

        </section>


        {/* ============================================================ */}
        {/* QRAUDDY ECOSYSTEM */}
        {/* ============================================================ */}

        <section className="bg-[#071525]">

          <div className="mx-auto max-w-[1180px] px-5 py-20 sm:px-8 lg:py-24">

            <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">

              <div>

                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                  <Layers3 className="h-6 w-6" />
                </div>

                <p className="mt-7 text-[10px] font-bold uppercase tracking-[0.16em] text-blue-400">
                  Connected operations
                </p>

                <h2 className="mt-4 text-3xl font-extrabold leading-[1.08] tracking-[-0.04em] text-white sm:text-4xl">
                  One operational foundation. Multiple workflows.
                </h2>

                <p className="mt-5 text-md leading-7 text-slate-400">
                  Qrbuddy is designed to connect operational functions across
                  the hospital so teams can work within a common framework for
                  accountability, execution and visibility.
                </p>

                <Link
                  href="/qrbuddy"
                  className="group mt-8 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3.5 text-md font-bold text-white transition hover:bg-blue-500"
                >
                  Explore Qrbuddy

                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>

              </div>


              <div className="grid gap-3 sm:grid-cols-2">

                {modules.slice(0, 6).map((item) => {

                  const ModuleIcon = item.icon;

                  return (
                    <Link
                      key={item.slug}
                      href={`/modules/${item.slug}`}
                      className={`group rounded-2xl border p-5 transition ${
                        item.slug === m.slug
                          ? "border-blue-400/40 bg-blue-500/10"
                          : "border-white/10 bg-white/[0.035] hover:border-blue-400/30 hover:bg-white/[0.06]"
                      }`}
                    >

                      <div className="flex items-center gap-3">

                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 text-blue-400">
                          <ModuleIcon className="h-4 w-4" />
                        </div>

                        <span className="text-md font-bold text-white">
                          {item.name}
                        </span>

                      </div>

                      <div className="mt-4 flex items-center gap-1 text-[10px] font-bold text-blue-400">
                        View module
                        <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                      </div>

                    </Link>
                  );
                })}

              </div>

            </div>

          </div>

        </section>


        {/* ============================================================ */}
        {/* RELATED MODULES */}
        {/* ============================================================ */}

        <section className="mx-auto max-w-[1180px] px-5 py-20 sm:px-8 lg:py-24">

          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">

            <div>

              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-blue-600">
                Explore further
              </p>

              <h2 className="mt-3 text-2xl font-extrabold tracking-[-0.03em] text-[#0b1b2b] sm:text-3xl">
                Related Qrbuddy modules
              </h2>

            </div>

            <Link
              href="/qrbuddy"
              className="inline-flex items-center gap-2 text-md font-bold text-blue-600"
            >
              View Qrbuddy
              <ArrowRight className="h-4 w-4" />
            </Link>

          </div>


          <div className="mt-8 grid gap-4 md:grid-cols-3">

            {relatedModules.map((item) => {

              const RelatedIcon = item.icon;

              return (
                <Link
                  key={item.slug}
                  href={`/modules/${item.slug}`}
                  className="group rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_18px_45px_rgba(15,23,42,0.07)]"
                >

                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <RelatedIcon className="h-5 w-5" />
                  </div>

                  <h3 className="mt-5 text-base font-bold text-[#0b1b2b]">
                    {item.name}
                  </h3>

                  <p className="mt-2 line-clamp-2 text-xs leading-5 text-slate-500">
                    {item.description}
                  </p>

                  <div className="mt-5 flex items-center gap-1 text-xs font-bold text-blue-600">
                    Explore module
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </div>

                </Link>
              );
            })}

          </div>

        </section>


        {/* ============================================================ */}
        {/* FAQ */}
        {/* ============================================================ */}

        <section className="border-t border-slate-100 bg-[#f6fafc]">

          <div className="mx-auto max-w-[1180px] px-5 py-20 sm:px-8 lg:py-24">

            <div className="text-center">

              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-blue-600">
                Frequently asked questions
              </p>

              <h2 className="mt-4 text-3xl font-extrabold tracking-[-0.04em] text-[#0b1b2b] sm:text-4xl">
                About {m.name}
              </h2>

            </div>


            <div className="mt-10 space-y-3">

              {faqItems.map((faq) => (

                <details
                  key={faq.question}
                  className="group rounded-2xl border border-slate-200 bg-white px-5 py-5"
                >

                  <summary className="cursor-pointer list-none pr-8 text-md font-bold text-[#0b1b2b] marker:hidden">
                    {faq.question}
                  </summary>

                  <p className="mt-4 text-md leading-6 text-slate-500">
                    {faq.answer}
                  </p>

                </details>

              ))}

            </div>

          </div>

        </section>


        {/* ============================================================ */}
        {/* CTA */}
        {/* ============================================================ */}

        <CTA />

      </main>
    </>
  );
}


/* ====================================================================== */
/* VALUE CARD                                                             */
/* ====================================================================== */

function ValueCard({
  icon: Icon,
  title,
  text,
}: {
  icon: typeof Target;
  title: string;
  text: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_8px_30px_rgba(15,23,42,0.04)] transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_18px_45px_rgba(15,23,42,0.07)]">

      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
        <Icon className="h-5 w-5" />
      </div>

      <h3 className="mt-5 text-lg font-extrabold tracking-[-0.02em] text-[#0b1b2b]">
        {title}
      </h3>

      <p className="mt-2 text-md leading-6 text-slate-500">
        {text}
      </p>

    </div>
  );
}


/* ====================================================================== */
/* MINI METRIC                                                            */
/* ====================================================================== */

function MiniMetric({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Target;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">

      <div className="flex items-center justify-between">

        <span className="text-[9px] font-bold uppercase tracking-[0.1em] text-slate-400">
          {label}
        </span>

        <Icon className="h-3.5 w-3.5 text-blue-500" />

      </div>

      <p className="mt-3 text-base font-extrabold text-[#0b1b2b]">
        {value}
      </p>

    </div>
  );
}