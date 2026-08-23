import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ClipboardCheck,
  Layers3,
  Settings2,
  ShieldCheck,
  Target,
  Workflow,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About Intellisia Technologies",
  description:
    "Intellisia Technologies builds operational software that helps organizations connect workflows, people, processes, assets, compliance and performance through one connected operating platform.",
  keywords: [
    "Intellisia Technologies",
    "Qrbuddy",
    "operational management software",
    "operations management platform",
    "workflow management software",
    "business operations software",
    "operational excellence software",
    "enterprise workflow platform",
  ],
  alternates: {
    canonical: "/about-us",
  },
  openGraph: {
    title: "About Intellisia Technologies",
    description:
      "Building technology that helps organizations turn operational complexity into structured, measurable execution.",
    type: "website",
  },
};

const industries = [
  {
    title: "Healthcare",
    description:
      "Connect service operations, assets, compliance, feedback and administrative workflows.",
  },
  {
    title: "Hospitality",
    description:
      "Coordinate guest services, maintenance, requests, housekeeping and operational workflows.",
  },
  {
    title: "Manufacturing",
    description:
      "Manage production support, maintenance, inspections, quality and compliance workflows.",
  },
  {
    title: "Education",
    description:
      "Streamline campus operations, facilities, assets, requests and administrative processes.",
  },
  {
    title: "Retail & Services",
    description:
      "Connect customer requests, store operations, service workflows, assets and feedback.",
  },
  {
    title: "Corporate & Enterprise",
    description:
      "Create a unified operational layer across departments, support functions and business processes.",
  },
];

const principles = [
  {
    icon: Workflow,
    title: "Workflow-driven",
    description:
      "We believe operational work should move through clearly defined processes rather than fragmented follow-ups.",
  },
  {
    icon: Target,
    title: "Accountability-first",
    description:
      "Every important task should have a clear owner, expected timeline and visible status.",
  },
  {
    icon: ShieldCheck,
    title: "Evidence-led",
    description:
      "Execution becomes stronger when actions, checks and outcomes can be verified.",
  },
  {
    icon: BarChart3,
    title: "Data-informed",
    description:
      "Operational data should help teams understand recurring problems and make better decisions.",
  },
];

const capabilities = [
  "Requests & service management",
  "Workflow & SOP execution",
  "Asset management",
  "Feedback management",
  "Audit management",
  "Compliance management",
  "Order & task management",
  "Gatepass & movement management",
  "Legal & case management",
];

export default function AboutPage() {
  return (
    <>
      {/* =========================================================
          HERO
      ========================================================= */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#f5faff] via-[#f8fbfd] to-white py-14 md:py-[90px]">
        <div className="absolute left-1/2 top-0 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-[#dcecff]/30 blur-3xl" />

        <div className="relative mx-auto w-[calc(100%-28px)] max-w-[1180px] md:w-[calc(100%-40px)]">
          <div className="mb-8 text-[13px] text-[#738495]">
            <Link
              href="/"
              className="transition hover:text-[#155eef]"
            >
              Home
            </Link>{" "}
            / About Us
          </div>

          <div className="mx-auto max-w-[900px] text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#cfe0ee] bg-white px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.1em] text-[#15519d] shadow-sm">
              <Layers3 size={14} />
              About Intellisia Technologies
            </span>

            <h1 className="mt-6 text-[clamp(42px,6vw,70px)] font-extrabold leading-[1.02] tracking-[-0.045em] text-[#0b1b2b]">
              Building technology for{" "}
              <span className="text-[#155eef]">
                better-run organizations.
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-[760px] text-[16px] leading-[1.8] text-[#607083] md:text-[18px]">
              Intellisia Technologies builds operational software that helps
              organizations bring people, processes, workflows, assets and
              performance together in one connected operating environment.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                href="/qrbuddy"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#155eef] px-5 py-3.5 text-sm font-bold text-white shadow-[0_10px_25px_rgba(21,94,239,0.22)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#0f52d6]"
              >
                Explore Qrbuddy
                <ArrowRight size={16} />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#d4e0e8] bg-white px-5 py-3.5 text-sm font-bold text-[#0b1b2b] transition duration-300 hover:-translate-y-0.5 hover:border-[#bcd0e0]"
              >
                Talk to our team
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          WHO WE ARE
      ========================================================= */}
      <section className="py-[72px] md:py-[100px]">
        <div className="mx-auto grid w-[calc(100%-28px)] max-w-[1180px] items-center gap-12 md:w-[calc(100%-40px)] lg:grid-cols-2 lg:gap-[80px]">
          <div>
            <span className="inline-flex items-center rounded-full border border-[#cfe0ee] bg-[#f5faff] px-3 py-2 text-[11px] font-bold uppercase tracking-[0.1em] text-[#15519d]">
              Who we are
            </span>

            <h2 className="mt-4 text-[clamp(34px,4vw,54px)] font-extrabold leading-[1.06] tracking-[-0.04em] text-[#0b1b2b]">
              Technology built around how organizations actually work.
            </h2>

            <p className="mt-5 text-[17px] leading-[1.8] text-[#607083]">
              Organizations depend on hundreds of activities happening every
              day — requests being raised, tasks being assigned, processes
              being followed, assets being maintained, issues being resolved
              and compliance requirements being completed.
            </p>

            <p className="mt-4 text-[17px] leading-[1.8] text-[#607083]">
              Yet much of this operational work is still managed through
              disconnected tools, spreadsheets, messages, calls and manual
              follow-ups.
            </p>

            <p className="mt-4 text-[17px] leading-[1.8] text-[#607083]">
              Intellisia exists to bring structure to that complexity.
            </p>
          </div>

          <div className="rounded-[28px] border border-[#dce6ee] bg-[#f5f9fc] p-5 md:p-7">
            <div className="rounded-[22px] border border-[#dce6ee] bg-white p-6 shadow-[0_12px_35px_rgba(16,45,70,0.05)]">
              <div className="flex items-center gap-3 border-b border-[#e8eef3] pb-5">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-[#eaf3ff] text-[#155eef]">
                  <Settings2 size={21} />
                </div>

                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#738495]">
                    Our focus
                  </p>

                  <h3 className="mt-1 text-[18px] font-extrabold text-[#0b1b2b]">
                    Operational clarity
                  </h3>
                </div>
              </div>

              <div className="mt-5 space-y-4">
                {[
                  "Make work visible",
                  "Make ownership clear",
                  "Make execution measurable",
                  "Make improvement continuous",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3"
                  >
                    <span className="grid h-7 w-7 place-items-center rounded-full bg-[#e1f8ee] text-[#0c9766]">
                      <CheckCircle2 size={15} />
                    </span>

                    <span className="text-sm font-semibold text-[#33485c]">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          OUR PURPOSE
      ========================================================= */}
      <section className="bg-[#071525] py-[72px] text-white md:py-[100px]">
        <div className="mx-auto w-[calc(100%-28px)] max-w-[900px] text-center md:w-[calc(100%-40px)]">
          <span className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.05] px-3 py-2 text-[11px] font-bold uppercase tracking-[0.1em] text-blue-300">
            Our purpose
          </span>

          <h2 className="mt-5 text-[clamp(34px,5vw,58px)] font-extrabold leading-[1.06] tracking-[-0.04em]">
            Turn operational complexity into{" "}
            <span className="text-blue-400">
              structured execution.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-[720px] text-[16px] leading-[1.8] text-slate-400 md:text-[18px]">
            Our goal is simple: give organizations the technology they need
            to coordinate work more effectively, create accountability,
            capture evidence and continuously improve how they operate.
          </p>
        </div>
      </section>

      {/* =========================================================
          WHAT WE BUILD
      ========================================================= */}
      <section className="py-[72px] md:py-[100px]">
        <div className="mx-auto w-[calc(100%-28px)] max-w-[1180px] md:w-[calc(100%-40px)]">
          <div className="mx-auto mb-12 max-w-[780px] text-center">
            <span className="inline-flex items-center rounded-full border border-[#cfe0ee] bg-[#f5faff] px-3 py-2 text-[11px] font-bold uppercase tracking-[0.1em] text-[#15519d]">
              What we build
            </span>

            <h2 className="mt-4 text-[clamp(34px,4vw,54px)] font-extrabold leading-[1.06] tracking-[-0.04em] text-[#0b1b2b]">
              One platform for the work behind the work.
            </h2>

            <p className="mx-auto mt-4 max-w-[700px] text-[16px] leading-[1.75] text-[#607083]">
              Our flagship platform, Qrbuddy, connects operational
              capabilities that are often managed separately.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((capability, index) => (
              <div
                key={capability}
                className="flex items-center gap-3 rounded-[16px] border border-[#dce6ee] bg-white p-4 shadow-[0_6px_25px_rgba(16,45,70,0.035)]"
              >
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[#eaf3ff] text-[10px] font-extrabold text-[#155eef]">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className="text-sm font-bold text-[#263c50]">
                  {capability}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-9 text-center">
            <Link
              href="/qrbuddy"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#155eef]"
            >
              Explore the Qrbuddy platform
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* =========================================================
          PRINCIPLES
      ========================================================= */}
      <section className="bg-[#f6fafc] py-[72px] md:py-[100px]">
        <div className="mx-auto w-[calc(100%-28px)] max-w-[1180px] md:w-[calc(100%-40px)]">
          <div className="mb-12 max-w-[780px]">
            <span className="inline-flex items-center rounded-full border border-[#cfe0ee] bg-white px-3 py-2 text-[11px] font-bold uppercase tracking-[0.1em] text-[#15519d]">
              How we think
            </span>

            <h2 className="mt-4 text-[clamp(34px,4vw,54px)] font-extrabold leading-[1.06] tracking-[-0.04em] text-[#0b1b2b]">
              Our approach to operational technology.
            </h2>

            <p className="mt-4 max-w-[700px] text-[16px] leading-[1.75] text-[#607083]">
              We design around the realities of operational teams — where
              execution, accountability and consistency matter every day.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {principles.map((principle) => {
              const Icon = principle.icon;

              return (
                <div
                  key={principle.title}
                  className="rounded-[22px] border border-[#dce6ee] bg-white p-6 shadow-[0_8px_30px_rgba(16,45,70,0.04)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_14px_35px_rgba(16,45,70,0.07)]"
                >
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-[#eaf3ff] text-[#155eef]">
                    <Icon size={20} />
                  </div>

                  <h3 className="mt-5 text-[20px] font-extrabold tracking-[-0.02em] text-[#0b1b2b]">
                    {principle.title}
                  </h3>

                  <p className="mt-2 text-sm leading-[1.7] text-[#607083]">
                    {principle.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================
          INDUSTRIES
      ========================================================= */}
      <section className="py-[72px] md:py-[100px]">
        <div className="mx-auto w-[calc(100%-28px)] max-w-[1180px] md:w-[calc(100%-40px)]">
          <div className="mx-auto mb-12 max-w-[800px] text-center">
            <span className="inline-flex items-center rounded-full border border-[#cfe0ee] bg-[#f5faff] px-3 py-2 text-[11px] font-bold uppercase tracking-[0.1em] text-[#15519d]">
              Built for different operating environments
            </span>

            <h2 className="mt-4 text-[clamp(34px,4vw,54px)] font-extrabold leading-[1.06] tracking-[-0.04em] text-[#0b1b2b]">
              One platform.
              <br />
              <span className="text-[#155eef]">
                Many industries.
              </span>
            </h2>

            <p className="mx-auto mt-4 max-w-[720px] text-[16px] leading-[1.75] text-[#607083]">
              Qrbuddy is designed around common operational challenges while
              remaining flexible enough to adapt to different industries,
              teams and workflows.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry) => (
              <Link
                key={industry.title}
                href={`/industries/${industry.title
                  .toLowerCase()
                  .replace(/ & /g, "-")
                  .replace(/\s+/g, "-")}`}
                className="group rounded-[20px] border border-[#dce6ee] bg-white p-6 shadow-[0_8px_30px_rgba(16,45,70,0.04)] transition duration-300 hover:-translate-y-1 hover:border-[#c5d8e8] hover:shadow-[0_14px_35px_rgba(16,45,70,0.08)]"
              >
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-[19px] font-extrabold tracking-[-0.02em] text-[#0b1b2b]">
                    {industry.title}
                  </h3>

                  <ArrowRight
                    size={17}
                    className="shrink-0 text-[#155eef] transition-transform duration-300 group-hover:translate-x-1"
                  />
                </div>

                <p className="mt-3 text-sm leading-[1.7] text-[#607083]">
                  {industry.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          OPERATING MODEL
      ========================================================= */}
      <section className="bg-[#f6fafc] py-[72px] md:py-[100px]">
        <div className="mx-auto w-[calc(100%-28px)] max-w-[1180px] md:w-[calc(100%-40px)]">
          <div className="mx-auto max-w-[800px] text-center">
            <span className="inline-flex items-center rounded-full border border-[#cfe0ee] bg-white px-3 py-2 text-[11px] font-bold uppercase tracking-[0.1em] text-[#15519d]">
              The Intellisia way
            </span>

            <h2 className="mt-4 text-[clamp(34px,4vw,54px)] font-extrabold leading-[1.06] tracking-[-0.04em] text-[#0b1b2b]">
              Capture. Assign. Execute. Verify. Improve.
            </h2>

            <p className="mx-auto mt-4 max-w-[700px] text-[16px] leading-[1.75] text-[#607083]">
              We believe operational excellence is not one large initiative.
              It is the result of consistently executing thousands of smaller
              workflows well.
            </p>
          </div>

          <div className="mt-12 grid gap-3 md:grid-cols-5">
            {[
              ["01", "Capture", "Make work visible."],
              ["02", "Assign", "Make ownership clear."],
              ["03", "Execute", "Make processes repeatable."],
              ["04", "Verify", "Make execution accountable."],
              ["05", "Improve", "Make performance better."],
            ].map(([number, title, description]) => (
              <div
                key={number}
                className="rounded-[20px] border border-[#dce6ee] bg-white p-5 text-center"
              >
                <span className="text-[11px] font-extrabold tracking-[0.08em] text-[#155eef]">
                  {number}
                </span>

                <h3 className="mt-3 text-[18px] font-extrabold text-[#0b1b2b]">
                  {title}
                </h3>

                <p className="mt-1.5 text-[12px] leading-[1.6] text-[#738495]">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          CTA
      ========================================================= */}
      <section className="bg-white py-[72px] md:py-[100px]">
        <div className="mx-auto w-[calc(100%-28px)] max-w-[900px] text-center md:w-[calc(100%-40px)]">
          <span className="inline-flex items-center rounded-full border border-[#cfe0ee] bg-[#f5faff] px-3 py-2 text-[11px] font-bold uppercase tracking-[0.1em] text-[#15519d]">
            Let's build better operations
          </span>

          <h2 className="mt-5 text-[clamp(34px,5vw,58px)] font-extrabold leading-[1.06] tracking-[-0.04em] text-[#0b1b2b]">
            Ready to make your operations more connected?
          </h2>

          <p className="mx-auto mt-5 max-w-[680px] text-[16px] leading-[1.8] text-[#607083]">
            Discover how Intellisia and Qrbuddy can help your organization
            create more structured, accountable and measurable workflows.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-[#155eef] px-5 py-3.5 text-sm font-bold text-white shadow-[0_10px_25px_rgba(21,94,239,0.2)] transition hover:-translate-y-0.5"
            >
              Talk to our team
              <ArrowRight size={16} />
            </Link>

            <Link
              href="/qrbuddy"
              className="inline-flex items-center gap-2 rounded-xl border border-[#d4e0e8] bg-white px-5 py-3.5 text-sm font-bold text-[#0b1b2b] transition hover:-translate-y-0.5"
            >
              Explore Qrbuddy
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}