
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Factory,
  HeartPulse,
  Hotel,
  Building2,
  GraduationCap,
  HardHat,
  Layers3,
  Package,
  ShieldCheck,
  ShoppingBag,
  Truck,
  Users2,
  Workflow,
  Zap,
} from "lucide-react";
import { getIndustry, industries } from "@/lib/industries";
import { Key, ReactElement, JSXElementConstructor, ReactNode, ReactPortal } from "react";

const SITE_URL = "https://resources.qrbuddy.in";

const iconMap = {
  manufacturing: Factory,
  healthcare: HeartPulse,
  hospitality: Hotel,
  logistics: Truck,
  retail: ShoppingBag,
  education: GraduationCap,
  construction: HardHat,
  corporate: Building2,
  "other-industries": Layers3,
};

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return industries.map((industry: { slug: any; }) => ({
    slug: industry.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustry(slug);

  if (!industry) {
    return {
      title: "Industry Not Found | QRBuddy",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const url = `${SITE_URL}/industries/${industry.slug}`;

  return {
    title: industry.metaTitle,
    description: industry.metaDescription,
    keywords: industry.keywords,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: industry.metaTitle,
      description: industry.metaDescription,
      url,
      siteName: "QRBuddy",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: industry.metaTitle,
      description: industry.metaDescription,
    },
  };
}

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
        className={`mb-5 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] ${
          light
            ? "border-white/15 bg-white/[0.06] text-blue-200"
            : "border-blue-100 bg-blue-50 text-[#155dfc]"
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#155dfc]" />
        {eyebrow}
      </div>

      <h2
        className={`text-3xl font-semibold leading-[1.1] tracking-[-0.05em] sm:text-4xl lg:text-[50px] ${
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

function OperationsVisual({
  industryName,
}: {
  industryName: string;
}) {
  return (
    <div className="relative mx-auto w-full max-w-[550px]">
      <div className="absolute -inset-10 rounded-full bg-blue-500/15 blur-[100px]" />

      <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[#101b31] p-5 shadow-[0_35px_100px_-30px_rgba(0,0,0,0.7)] sm:p-7">
        <div className="flex items-center justify-between border-b border-white/10 pb-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#155dfc] text-white">
              <Layers3 size={19} />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">
                QRBuddy operations
              </p>
              <p className="mt-1 text-[10px] text-slate-400">
                {industryName} workflow concept
              </p>
            </div>
          </div>

          <span className="rounded-full border border-blue-400/20 bg-blue-400/10 px-3 py-1.5 text-[10px] font-medium text-blue-200">
            Platform overview
          </span>
        </div>

        <div className="mt-6 rounded-2xl border border-white/[0.08] bg-white/[0.04] p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-[0.15em] text-slate-400">
                Operational workflow
              </p>
              <p className="mt-2 text-lg font-semibold text-white">
                From request to completion
              </p>
            </div>
            <Workflow size={23} className="text-blue-300" />
          </div>

          <div className="mt-7 space-y-3">
            {[
              {
                title: "Request captured",
                detail: "Operational activity recorded",
                icon: ClipboardCheck,
              },
              {
                title: "Task coordinated",
                detail: "Responsibility assigned",
                icon: Users2,
              },
              {
                title: "Activity completed",
                detail: "Work documented",
                icon: CheckCircle2,
              },
            ].map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="flex items-center gap-4 rounded-xl border border-white/[0.07] bg-[#17253d] p-4"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-300">
                    <Icon size={18} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold text-white">
                      {item.title}
                    </p>
                    <p className="mt-1 text-[10px] text-slate-400">
                      {item.detail}
                    </p>
                  </div>

                  {index === 2 ? (
                    <CheckCircle2
                      size={17}
                      className="shrink-0 text-emerald-400"
                    />
                  ) : (
                    <ArrowRight
                      size={16}
                      className="shrink-0 text-slate-500"
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3">
          {[
            { title: "Asset information", icon: Package },
            { title: "Inspection records", icon: ShieldCheck },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-xl border border-white/[0.08] bg-white/[0.04] p-4"
              >
                <Icon size={19} className="text-blue-300" />
                <p className="mt-4 text-xs font-semibold text-white">
                  {item.title}
                </p>
                <p className="mt-1 text-[10px] text-slate-400">
                  Connected operational information
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-4 flex items-center gap-3 rounded-xl border border-blue-400/15 bg-blue-500/[0.08] p-4">
          <Zap size={18} className="shrink-0 text-blue-300" />
          <p className="text-[10px] leading-5 text-slate-300">
            A conceptual representation of how QR-enabled operational
            workflows can be organized.
          </p>
        </div>
      </div>

      <div className="absolute -left-5 top-16 hidden rounded-2xl border border-white/10 bg-[#1a2943] p-4 shadow-2xl sm:block">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-500/15 text-blue-300">
            <Workflow size={17} />
          </div>
          <div>
            <p className="text-[10px] font-semibold text-white">
              Connected processes
            </p>
            <p className="mt-1 text-[9px] text-slate-400">
              One operational view
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default async function IndustryPage({ params }: PageProps) {
  const { slug } = await params;
  const industry = getIndustry(slug);

  if (!industry) {
    notFound();
  }

  const Icon = iconMap[industry.slug as keyof typeof iconMap] ?? Layers3;

  const relatedIndustries = industries
    .filter((item: { slug: any; }) => item.slug !== industry.slug)
    .slice(0, 3);

  const url = `${SITE_URL}/industries/${industry.slug}`;

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: industry.metaTitle,
        description: industry.metaDescription,
        isPartOf: {
          "@id": `${SITE_URL}/#website`,
        },
        about: {
          "@type": "Thing",
          name: `${industry.name} operations`,
        },
        breadcrumb: {
          "@id": `${url}#breadcrumb`,
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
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
          {
            "@type": "ListItem",
            position: 3,
            name: industry.name,
            item: url,
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: industry.faqs.map((faq: { question: any; answer: any; }) => ({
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

        <div className="mx-auto max-w-7xl pb-24 pt-28 lg:pb-32 lg:pt-36">
          <Link
            href="/industries"
            className="mb-12 inline-flex items-center gap-2 text-xs font-medium text-slate-400 transition hover:text-white"
          >
            <ArrowLeft size={15} />
            All industries
          </Link>

          <div className="grid items-center gap-16 lg:grid-cols-[1.02fr_0.98fr] lg:gap-10">
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-400/[0.08] px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-blue-200">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                {industry.eyebrow}
              </div>

              <h1 className="mt-8 max-w-2xl text-[42px] font-semibold leading-[1.08] tracking-[-0.055em] text-white sm:text-6xl lg:text-[66px]">
                {industry.headline}
                <span className="mt-2 block bg-gradient-to-r from-blue-300 via-blue-400 to-indigo-300 bg-clip-text text-transparent">
                  {industry.headlineAccent}
                </span>
              </h1>

              <p className="mt-7 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
                {industry.description}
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
                  href="/modules"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-7 py-4 text-sm font-semibold text-white transition hover:border-white/40 hover:bg-white/[0.06]"
                >
                  Explore modules
                  <ArrowUpRight size={16} />
                </Link>
              </div>

              <div className="mt-12 flex flex-wrap gap-x-7 gap-y-4 border-t border-white/10 pt-7">
                {[
                  "QR-enabled workflows",
                  "Connected operations",
                  "Organized task management",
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
              <OperationsVisual industryName={industry.name} />
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-blue-400/50 to-transparent" />
      </section>

      

      {/* INTRODUCTION */}
      <section className="px-6 py-24 sm:px-10 lg:px-12 lg:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <div className="flex h-16 w-16 items-center justify-center rounded-[22px] border border-blue-100 bg-blue-50 text-[#155dfc]">
              <Icon size={29} strokeWidth={1.6} />
            </div>

            <p className="mt-7 text-xs font-semibold uppercase tracking-[0.2em] text-[#155dfc]">
              Understanding your industry
            </p>

            <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-[-0.045em] text-slate-950 sm:text-5xl">
              Operations need more than disconnected tools.
            </h2>
          </div>

          <div>
            <p className="text-base leading-8 text-slate-500">
              {industry.introduction}
            </p>

            <div className="mt-8 grid grid-cols-2 gap-3">
              {[
                "People",
                "Assets",
                "Facilities",
                "Workflows",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4"
                >
                  <CheckCircle2
                    size={17}
                    className="shrink-0 text-[#155dfc]"
                  />
                  <span className="text-sm font-medium text-slate-700">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CHALLENGES */}
      <section className="bg-[#f7f9fc] px-6 py-24 sm:px-10 lg:px-12 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Operational challenges"
            title={`The challenges behind ${industry.name.toLowerCase()} operations.`}
            description="When information, requests and responsibilities are spread across different channels, everyday operations can become harder to coordinate."
          />

          <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {industry.challenges.map((item: { title: boolean | Key | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | Promise<string | number | bigint | boolean | ReactPortal | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined; description: string | number | bigint | boolean | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | ReactPortal | Promise<string | number | bigint | boolean | ReactPortal | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined; }, index: number) => (
              <div
                key={item.title}
                className="rounded-[24px] border border-slate-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-950/[0.04]"
              >
                <span className="text-xs font-semibold tracking-[0.15em] text-blue-300">
                  0{index + 1}
                </span>
                <h3 className="mt-7 text-lg font-semibold tracking-tight text-slate-950">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-500">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SOLUTIONS */}
      <section className="px-6 py-24 sm:px-10 lg:px-12 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="How QRBuddy helps"
            title="A connected approach to everyday operations."
            description={`Explore how QRBuddy can help organize ${industry.name.toLowerCase()} workflows, connect operational information and coordinate teams.`}
          />

          <div className="mt-16 grid gap-5 md:grid-cols-2">
            {industry.solutions.map((item, index) => (
              <div
                key={item.title}
                className="group flex gap-5 rounded-[25px] border border-slate-200 bg-white p-7 transition-all duration-300 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-950/[0.04] sm:p-9"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-[#155dfc] transition-all duration-300 group-hover:bg-[#155dfc] group-hover:text-white">
                  {index === 0 ? (
                    <Package size={22} />
                  ) : index === 1 ? (
                    <Workflow size={22} />
                  ) : index === 2 ? (
                    <ClipboardCheck size={22} />
                  ) : (
                    <Users2 size={22} />
                  )}
                </div>

                <div>
                  <h3 className="text-lg font-semibold tracking-tight text-slate-950">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-500">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WORKFLOW */}
      <section className="relative isolate overflow-hidden bg-[#071326] px-6 py-24 sm:px-10 lg:px-12 lg:py-32">
        <div className="absolute -right-40 top-0 -z-10 h-[500px] w-[500px] rounded-full bg-blue-600/15 blur-[120px]" />

        <div className="mx-auto max-w-7xl">
          <SectionHeading
            light
            eyebrow="A more organized process"
            title="From the first request to the final record."
            description={`A structured operational journey designed around the activities that matter in ${industry.name.toLowerCase()}.`}
          />

          <div className="relative mt-20 grid gap-4 md:grid-cols-4">
            {industry.workflow.map((step, index) => (
              <div
                key={step.title}
                className="rounded-[24px] border border-white/10 bg-white/[0.045] p-7 transition-all duration-300 hover:border-blue-400/40 hover:bg-white/[0.075]"
              >
                <div className="flex items-center justify-between">
                  <span className="text-3xl font-semibold tracking-[-0.05em] text-blue-300">
                    0{index + 1}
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
        </div>
      </section>

      {/* BENEFITS */}
      <section className="px-6 py-24 sm:px-10 lg:px-12 lg:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#155dfc]">
              The operational advantage
            </p>

            <h2 className="mt-5 text-3xl font-semibold leading-[1.1] tracking-[-0.05em] text-slate-950 sm:text-5xl">
              Bring more structure to the work that matters.
            </h2>

            <p className="mt-6 text-base leading-8 text-slate-500">
              QRBuddy provides a connected approach to organizing
              operational activities, helping teams work with clearer
              responsibilities and more accessible information.
            </p>

            <Link
              href="/contact"
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#155dfc] px-7 py-4 text-sm font-semibold text-white transition hover:-translate-y-1 hover:bg-blue-700"
            >
              Discuss your workflow
              <ArrowRight size={17} />
            </Link>
          </div>

          <div className="rounded-[28px] border border-slate-200 bg-[#f8faff] p-7 sm:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#155dfc]">
              What better organization supports
            </p>

            <div className="mt-7 space-y-4">
              {industry.benefits.map((benefit) => (
                <div
                  key={benefit}
                  className="flex items-center gap-4 rounded-xl border border-slate-100 bg-white p-4"
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-50 text-[#155dfc]">
                    <Check size={16} />
                  </div>
                  <p className="text-sm font-medium leading-6 text-slate-700">
                    {benefit}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* RELATED INDUSTRIES */}
      <section className="bg-[#f7f9fc] px-6 py-24 sm:px-10 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#155dfc]">
                Explore more
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-[-0.045em] text-slate-950 sm:text-4xl">
                Other industries we support.
              </h2>
            </div>

            <Link
              href="/industries"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#155dfc] transition hover:text-blue-800"
            >
              View all industries
              <ArrowUpRight size={17} />
            </Link>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {relatedIndustries.map((item: { slug: Key | null | undefined; name: string | number | bigint | boolean | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | ReactPortal | Promise<string | number | bigint | boolean | ReactPortal | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined; description: string | number | bigint | boolean | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | ReactPortal | Promise<string | number | bigint | boolean | ReactPortal | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined; }) => {
              const RelatedIcon =
                iconMap[item.slug as keyof typeof iconMap];

              return (
                <Link
                  key={item.slug}
                  href={`/industries/${item.slug}`}
                  className="group rounded-[23px] border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-[#155dfc] transition-colors group-hover:bg-[#155dfc] group-hover:text-white">
                      <RelatedIcon size={22} />
                    </div>
                    <ArrowUpRight
                      size={18}
                      className="text-slate-400 transition group-hover:text-[#155dfc]"
                    />
                  </div>

                  <h3 className="mt-6 text-lg font-semibold text-slate-950">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    {item.description}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-6 py-24 sm:px-10 lg:px-12 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#155dfc]">
              Frequently asked questions
            </p>
            <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-[-0.045em] text-slate-950 sm:text-5xl">
              Questions about QRBuddy for {industry.name.toLowerCase()}.
            </h2>
            <p className="mt-5 max-w-md text-sm leading-7 text-slate-500">
              Find answers about industry workflows, QR-enabled operations
              and how QRBuddy can support your teams.
            </p>
          </div>

          <div className="space-y-3">
            {industry.faqs.map((faq: { question: boolean | Key | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | Promise<string | number | bigint | boolean | ReactPortal | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined; answer: string | number | bigint | boolean | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | ReactPortal | Promise<string | number | bigint | boolean | ReactPortal | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined; }, index: number) => (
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

      {/* FINAL CTA */}
      <section className="relative isolate overflow-hidden bg-[#155dfc] px-6 py-24 sm:px-10 lg:px-12 lg:py-28">
        <div className="absolute -right-24 -top-48 -z-10 h-[500px] w-[500px] rounded-full border border-white/10" />
        <div className="absolute -right-12 -top-36 -z-10 h-[350px] w-[350px] rounded-full border border-white/10" />
        <div className="absolute -bottom-48 -left-32 -z-10 h-[400px] w-[400px] rounded-full bg-blue-400/30 blur-[90px]" />

        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-10 lg:flex-row lg:items-center">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-100">
              Built around your operations
            </p>
            <h2 className="mt-5 text-3xl font-semibold leading-[1.08] tracking-[-0.05em] text-white sm:text-5xl lg:text-[58px]">
              Ready to rethink your
              <span className="block text-blue-200">
                {industry.name.toLowerCase()} operations?
              </span>
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-blue-100">
              Share your operational challenges and discover how QRBuddy
              could help bring your workflows, teams and information together.
            </p>
          </div>

          <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-semibold text-[#155dfc] transition hover:-translate-y-1 hover:bg-blue-50"
            >
              Talk to our team
              <ArrowRight size={17} />
            </Link>

            <Link
              href="/industries"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-7 py-4 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              All industries
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
