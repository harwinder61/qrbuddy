import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Activity,
  Boxes,
  ShieldCheck,
  ClipboardCheck,
  Headphones,
  AlertTriangle,
  Wrench,
  Users,
  Clock3,
  ArrowUpRight,
  ChevronDown,
} from "lucide-react";
import { modules, useCases } from "@/lib/data";
import { ModuleCard } from "@/components/ModuleCard";
import { CTA } from "@/components/CTA";
import { JsonLd } from "@/components/JsonLd";

const problemCards = [
  {
    t: "Requests",
    d: "Service needs get lost across calls, messages and manual follow-ups.",
    Icon: Headphones,
  },
  {
    t: "SOPs",
    d: "Processes exist, but execution is difficult to verify at scale.",
    Icon: ClipboardCheck,
  },
  {
    t: "Assets",
    d: "Maintenance and equipment visibility is fragmented.",
    Icon: Boxes,
  },
  {
    t: "Risk",
    d: "Audit, compliance and experience gaps surface late.",
    Icon: ShieldCheck,
  },
];

export default function Home() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Intellisia Technologies",
          url: "https://www.intellisiatechnologies.com",
          logo: "https://www.intellisiatechnologies.com/logo.png",
          description:
            "Intellisia Technologies develops operational software that helps organizations connect workflows, accountability, evidence and continuous improvement.",
          sameAs: ["https://www.intellisiatechnologies.com"],
        }}
      />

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
          featureList: [
            "Helpdesk Management",
            "Checklist Management",
            "Asset Management",
            "Feedback Management",
            "Audit Management",
            "Gatepass Management",
            "Order Management",
            "Compliance Management",
            "Legal Case Management",
          ],
        }}
      />
      <section className="bg-[radial-gradient(circle_at_75%_25%,rgba(22,184,200,0.15),transparent_26%),radial-gradient(circle_at_18%_10%,rgba(21,94,239,0.12),transparent_28%),linear-gradient(#fff,#f7fbfe)] py-[60px] md:py-[86px] lg:pb-[72px]">
        <div className="mx-auto max-w-[1180px] text-center items-center">
          <div className="mb-10 px-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#cfe0ee] bg-[#f5faff] px-3 py-2 text-[12px] font-bold uppercase tracking-[0.08em] text-[#15519d] mb-4">
              OPERATIONAL CONTROL PLATFORM
            </span>
            <h1 className="max-w-[1000px] mx-auto font-sans text-4xl md:text-7xl font-extrabold tracking-[-0.035em] text-[#0b1b2b]">
              Turn operational complexity into{" "}
              <span className="text-[#155eef]">accountable execution.</span>
            </h1>
            <p className="max-w-[800px] mx-auto mt-5 text-md leading-[1.65] text-[#607083]">
              Qrbuddy connects service requests, workflows, SOPs, assets,
              audits, feedback, compliance and approvals in one operational
              control layer—giving teams clarity on ownership, timelines,
              execution and performance.
            </p>
            <div className="my-7 flex flex-wrap justify-center items-center gap-3">
              <Link
                href="/qrbuddy"
                className="w-100 md:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#155eef] px-[18px] py-[13px] text-md font-bold text-white shadow-[0_8px_22px_rgba(21,94,239,0.22)] transition hover:-translate-y-px"
              >
                Explore Qrbuddy <ArrowRight size={16} />
              </Link>
              <Link
                href="/contact"
                className="w-100 md:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-[#d4e0e8] bg-white px-[18px] py-[13px] text-md font-bold text-[#0b1b2b] transition hover:-translate-y-px"
              >
                Request a walkthrough
              </Link>
            </div>
            <div className="max-w-[650px] mt-1 mx-auto flex flex-wrap gap-x-[22px] gap-y-2 text-[13px] font-semibold text-[#5d6e7f]">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 size={16} className="text-[#155eef]" />
                Ownership
              </span>

              <span className="flex items-center gap-1.5">
                <CheckCircle2 size={16} className="text-[#155eef]" />
                SLA / TAT
              </span>

              <span className="flex items-center gap-1.5">
                <CheckCircle2 size={16} className="text-[#155eef]" />
                Evidence
              </span>

              <span className="flex items-center gap-1.5">
                <CheckCircle2 size={16} className="text-[#155eef]" />
                Analytics
              </span>

              <span className="flex items-center gap-1.5">
                <CheckCircle2 size={16} className="text-[#155eef]" />
                Audit-ready workflows
              </span>
            </div>
          </div>
          <div className="w-full px-4 overflow-hidden rounded-[22px] border border-slate-200 bg-[#f7f9fc] text-slate-900 shadow-[0_30px_80px_rgba(15,23,42,0.12),0_8px_24px_rgba(15,23,42,0.06)]">
            {/* Dashboard body */}
            <div className="w-full overflow-hidden rounded-[22px] border border-slate-200 bg-white shadow-[0_25px_70px_rgba(15,23,42,0.12)]">
              {/* =========================================================
      DASHBOARD HEADER
  ========================================================= */}
              <div className="border-b border-slate-200 bg-white px-4 py-4 sm:px-5">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex min-w-0 items-center gap-3">
                    {/* Logo */}
                    <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-blue-600 text-sm font-black text-white shadow-[0_6px_18px_rgba(37,99,235,0.25)]">
                      Q
                    </div>

                    <div className="min-w-0">
                      <div className="truncate text-[13px] font-extrabold tracking-[-0.01em] text-slate-900">
                        Qrbuddy
                      </div>

                      <div className="truncate text-[10px] font-medium text-slate-400">
                        Operations Command Centre
                      </div>
                    </div>
                  </div>

                  <div className="hidden items-center gap-3 sm:flex">
                    <div className="flex items-center gap-1.5 rounded-full border border-emerald-100 bg-emerald-50 px-2.5 py-1.5">
                      <span className="relative flex h-2 w-2">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                      </span>

                      <span className="text-[9px] font-bold text-emerald-700">
                        Live
                      </span>
                    </div>

                    <div className="h-5 w-px bg-slate-200" />

                    <span className="text-[9px] font-medium text-slate-400">
                      Today · 10:42 AM
                    </span>
                  </div>
                </div>
              </div>

              {/* =========================================================
      DASHBOARD BODY
  ========================================================= */}
              <div className="bg-[#f8fafc] p-3 sm:p-5">
                {/* =======================================================
        TOP BAR
    ======================================================= */}
                <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                  <div>
                    <h3 className="text-[13px] font-extrabold tracking-[-0.01em] text-slate-900">
                      Operational overview
                    </h3>

                    <p className="mt-0.5 text-[9px] text-slate-400">
                      A single view of work, performance and operational health.
                    </p>
                  </div>

                  <button
                    type="button"
                    className="flex w-fit items-center gap-2 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[9px] font-semibold text-slate-500 shadow-sm"
                  >
                    Last 7 days
                    <ChevronDown className="h-3 w-3" />
                  </button>
                </div>

                {/* =======================================================
        KPI CARDS
    ======================================================= */}
                <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
                  {/* Open Work */}
                  <div className="group rounded-2xl border border-slate-200 bg-white p-4 transition hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(15,23,42,0.07)]">
                    <div className="flex items-center justify-between">
                      <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                        <Activity className="h-4 w-4" />
                      </div>

                      <ArrowUpRight className="h-3.5 w-3.5 text-slate-300 transition group-hover:text-blue-500" />
                    </div>

                    <div className="mt-4">
                      <div className="text-[9px] font-semibold uppercase tracking-[0.06em] text-slate-400">
                        Open work
                      </div>

                      <div className="mt-1 text-[26px] font-black tracking-[-0.04em] text-slate-900">
                        128
                      </div>
                    </div>

                    <div className="mt-2 flex items-center gap-1.5">
                      <span className="text-[9px] font-bold text-emerald-600">
                        ↓ 12%
                      </span>

                      <span className="text-[9px] text-slate-400">
                        vs yesterday
                      </span>
                    </div>
                  </div>

                  {/* Overdue */}
                  <div className="group rounded-2xl border border-slate-200 bg-white p-4 transition hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(15,23,42,0.07)]">
                    <div className="flex items-center justify-between">
                      <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                        <Clock3 className="h-4 w-4" />
                      </div>

                      <span className="rounded-full bg-red-50 px-2 py-1 text-[8px] font-bold text-red-500">
                        Attention
                      </span>
                    </div>

                    <div className="mt-4">
                      <div className="text-[9px] font-semibold uppercase tracking-[0.06em] text-slate-400">
                        Overdue
                      </div>

                      <div className="mt-1 text-[26px] font-black tracking-[-0.04em] text-slate-900">
                        07
                      </div>
                    </div>

                    <div className="mt-2 flex items-center gap-1.5">
                      <span className="text-[9px] font-bold text-red-500">
                        ↑ 2
                      </span>

                      <span className="text-[9px] text-slate-400">
                        require attention
                      </span>
                    </div>
                  </div>

                  {/* SLA */}
                  <div className="group rounded-2xl border border-slate-200 bg-white p-4 transition hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(15,23,42,0.07)]">
                    <div className="flex items-center justify-between">
                      <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                        <CheckCircle2 className="h-4 w-4" />
                      </div>

                      <span className="text-[8px] font-bold text-emerald-600">
                        Healthy
                      </span>
                    </div>

                    <div className="mt-4">
                      <div className="text-[9px] font-semibold uppercase tracking-[0.06em] text-slate-400">
                        SLA compliance
                      </div>

                      <div className="mt-1 text-[26px] font-black tracking-[-0.04em] text-slate-900">
                        94%
                      </div>
                    </div>

                    <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-100">
                      <div className="h-full w-[94%] rounded-full bg-emerald-500" />
                    </div>
                  </div>

                  {/* Process adherence */}
                  <div className="group rounded-2xl border border-slate-200 bg-white p-4 transition hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(15,23,42,0.07)]">
                    <div className="flex items-center justify-between">
                      <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                        <ClipboardCheck className="h-4 w-4" />
                      </div>

                      <span className="text-[8px] font-bold text-violet-600">
                        +3.2%
                      </span>
                    </div>

                    <div className="mt-4">
                      <div className="text-[9px] font-semibold uppercase tracking-[0.06em] text-slate-400">
                        Process adherence
                      </div>

                      <div className="mt-1 text-[26px] font-black tracking-[-0.04em] text-slate-900">
                        96%
                      </div>
                    </div>

                    <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-100">
                      <div className="h-full w-[96%] rounded-full bg-violet-500" />
                    </div>
                  </div>
                </div>

                {/* =======================================================
        MAIN ANALYTICS
    ======================================================= */}
                <div className="mt-3 grid gap-3 lg:grid-cols-[1.65fr_0.9fr]">
                  {/* =====================================================
          ACTIVITY CHART
      ===================================================== */}
                  <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="text-[11px] font-extrabold text-slate-900">
                          Operational activity
                        </div>

                        <div className="mt-1 text-[8px] text-slate-400">
                          Requests and completed work
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1.5">
                          <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                          <span className="text-[8px] text-slate-400">
                            Requests
                          </span>
                        </div>

                        <div className="flex items-center gap-1.5">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                          <span className="text-[8px] text-slate-400">
                            Completed
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Chart */}
                    <div className="relative mt-5 h-[190px]">
                      {/* Grid */}
                      <div className="absolute inset-0 flex flex-col justify-between">
                        <span className="border-t border-slate-100" />
                        <span className="border-t border-slate-100" />
                        <span className="border-t border-slate-100" />
                        <span className="border-t border-slate-100" />
                        <span className="border-t border-slate-100" />
                      </div>

                      {/* SVG */}
                      <svg
                        viewBox="0 0 700 180"
                        preserveAspectRatio="none"
                        className="absolute inset-0 h-full w-full"
                      >
                        <defs>
                          <linearGradient
                            id="activityGradient"
                            x1="0"
                            y1="0"
                            x2="0"
                            y2="1"
                          >
                            <stop
                              offset="0%"
                              stopColor="rgba(37,99,235,0.18)"
                            />

                            <stop offset="100%" stopColor="rgba(37,99,235,0)" />
                          </linearGradient>
                        </defs>

                        {/* Area */}
                        <path
                          d="
                M0 125
                C55 115 70 95 120 105
                C170 115 185 75 230 82
                C280 90 300 55 345 68
                C395 82 415 45 460 55
                C510 65 530 32 575 47
                C620 62 650 38 700 25
                L700 180
                L0 180
                Z
              "
                          fill="url(#activityGradient)"
                        />

                        {/* Requests */}
                        <path
                          d="
                M0 125
                C55 115 70 95 120 105
                C170 115 185 75 230 82
                C280 90 300 55 345 68
                C395 82 415 45 460 55
                C510 65 530 32 575 47
                C620 62 650 38 700 25
              "
                          fill="none"
                          stroke="#2563eb"
                          strokeWidth="3"
                          strokeLinecap="round"
                        />

                        {/* Completed */}
                        <path
                          d="
                M0 150
                C55 140 75 125 120 135
                C165 145 185 110 230 118
                C280 126 300 95 345 105
                C390 115 420 82 460 95
                C510 105 530 70 575 82
                C620 94 650 72 700 60
              "
                          fill="none"
                          stroke="#10b981"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeDasharray="5 5"
                        />
                      </svg>

                      {/* X axis */}
                      <div className="absolute inset-x-0 bottom-0 flex justify-between text-[8px] text-slate-400">
                        <span>Mon</span>
                        <span>Tue</span>
                        <span>Wed</span>
                        <span>Thu</span>
                        <span>Fri</span>
                        <span>Sat</span>
                        <span>Sun</span>
                      </div>
                    </div>
                  </div>

                  {/* =====================================================
          PERFORMANCE PANEL
      ===================================================== */}
                  <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
                    <div>
                      <div className="text-[11px] font-extrabold text-slate-900">
                        Operational health
                      </div>

                      <div className="mt-1 text-[8px] text-slate-400">
                        Current performance across key areas
                      </div>
                    </div>

                    <div className="mt-5 space-y-5">
                      {/* Service */}
                      <div>
                        <div className="mb-2 flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="grid h-7 w-7 place-items-center rounded-lg bg-blue-50 text-blue-600">
                              <Activity className="h-3.5 w-3.5" />
                            </div>

                            <span className="text-[9px] font-bold text-slate-700">
                              Service delivery
                            </span>
                          </div>

                          <span className="text-[9px] font-extrabold text-slate-800">
                            92%
                          </span>
                        </div>

                        <div className="h-1.5 rounded-full bg-slate-100">
                          <div className="h-full w-[92%] rounded-full bg-blue-500" />
                        </div>
                      </div>

                      {/* Teams */}
                      <div>
                        <div className="mb-2 flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="grid h-7 w-7 place-items-center rounded-lg bg-violet-50 text-violet-600">
                              <Users className="h-3.5 w-3.5" />
                            </div>

                            <span className="text-[9px] font-bold text-slate-700">
                              Team execution
                            </span>
                          </div>

                          <span className="text-[9px] font-extrabold text-slate-800">
                            88%
                          </span>
                        </div>

                        <div className="h-1.5 rounded-full bg-slate-100">
                          <div className="h-full w-[88%] rounded-full bg-violet-500" />
                        </div>
                      </div>

                      {/* Assets */}
                      <div>
                        <div className="mb-2 flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="grid h-7 w-7 place-items-center rounded-lg bg-amber-50 text-amber-600">
                              <Wrench className="h-3.5 w-3.5" />
                            </div>

                            <span className="text-[9px] font-bold text-slate-700">
                              Asset readiness
                            </span>
                          </div>

                          <span className="text-[9px] font-extrabold text-slate-800">
                            96%
                          </span>
                        </div>

                        <div className="h-1.5 rounded-full bg-slate-100">
                          <div className="h-full w-[96%] rounded-full bg-amber-500" />
                        </div>
                      </div>

                      {/* Compliance */}
                      <div>
                        <div className="mb-2 flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="grid h-7 w-7 place-items-center rounded-lg bg-emerald-50 text-emerald-600">
                              <ClipboardCheck className="h-3.5 w-3.5" />
                            </div>

                            <span className="text-[9px] font-bold text-slate-700">
                              Compliance
                            </span>
                          </div>

                          <span className="text-[9px] font-extrabold text-slate-800">
                            94%
                          </span>
                        </div>

                        <div className="h-1.5 rounded-full bg-slate-100">
                          <div className="h-full w-[94%] rounded-full bg-emerald-500" />
                        </div>
                      </div>
                    </div>

                    {/* Alert */}
                    <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-amber-100 bg-amber-50 p-3">
                      <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600" />

                      <div>
                        <div className="text-[9px] font-bold text-amber-800">
                          7 items need attention
                        </div>

                        <div className="mt-0.5 text-[8px] leading-4 text-amber-700">
                          Review overdue work before the next SLA checkpoint.
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* =======================================================
        BOTTOM SUMMARY
    ======================================================= */}
                <div className="mt-3 grid grid-cols-2 gap-3 lg:grid-cols-4">
                  <div className="rounded-xl border border-slate-200 bg-white px-3.5 py-3">
                    <div className="text-[8px] font-semibold uppercase tracking-[0.05em] text-slate-400">
                      Completed today
                    </div>
                    <div className="mt-1 text-[17px] font-black text-slate-900">
                      184
                    </div>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-white px-3.5 py-3">
                    <div className="text-[8px] font-semibold uppercase tracking-[0.05em] text-slate-400">
                      Active workflows
                    </div>
                    <div className="mt-1 text-[17px] font-black text-slate-900">
                      42
                    </div>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-white px-3.5 py-3">
                    <div className="text-[8px] font-semibold uppercase tracking-[0.05em] text-slate-400">
                      Exceptions
                    </div>
                    <div className="mt-1 text-[17px] font-black text-slate-900">
                      11
                    </div>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-white px-3.5 py-3">
                    <div className="text-[8px] font-semibold uppercase tracking-[0.05em] text-slate-400">
                      Work completed on time
                    </div>
                    <div className="mt-1 text-[17px] font-black text-emerald-600">
                      94.2%
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-[68px] md:py-[92px]">
        <div className="mx-auto w-[calc(100%-28px)] max-w-[1180px] md:w-[calc(100%-40px)]">
          <div className="mb-[42px] max-w-[760px]">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#cfe0ee] bg-[#f5faff] px-3 py-2 text-[12px] font-bold uppercase tracking-[0.08em] text-[#15519d]">
              The operational complexity problem
            </span>
            <h2 className="mt-3.5 mb-3 text-[clamp(32px,4vw,52px)] font-extrabold leading-[1.08] tracking-[-0.035em] text-[#0b1b2b]">
              Every organization has work happening across people, departments,
              locations, vendors and systems.
            </h2>
            <p className="text-md leading-[1.65] text-[#607083]">
              Requests arrive through calls and messages. Tasks depend on
              follow-up. SOPs exist but execution is difficult to verify. Assets
              need maintenance. Audits generate actions. Compliance deadlines
              approach. Customer and employee feedback gets lost.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {problemCards.map(({ t, d, Icon }) => (
              <div
                className="rounded-[20px] border border-[#dce6ee] bg-white p-[22px] shadow-[0_8px_30px_rgba(16,45,70,0.05)]"
                key={t}
              >
                <div className="mb-[18px] grid h-[42px] w-[42px] place-items-center rounded-xl bg-[#eef5ff] text-[#155eef]">
                  <Icon size={20} />
                </div>
                <h3 className="my-3 text-[20px] font-extrabold leading-tight tracking-[-0.02em] text-[#0b1b2b]">
                  {t}
                </h3>
                <p className="text-md text-[#607083]">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-[68px] md:py-[92px] bg-[#f6fafc]">
        <div className="mx-auto w-[calc(100%-28px)] max-w-[1180px] md:w-[calc(100%-40px)]">
          <div className="mb-[42px] max-w-[760px]">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#cfe0ee] bg-[#f5faff] px-3 py-2 text-[12px] font-bold uppercase tracking-[0.08em] text-[#15519d]">
              One operating model
            </span>

            <h2 className="mt-3.5 mb-3 text-[clamp(32px,4vw,52px)] font-extrabold leading-[1.08] tracking-[-0.035em] text-[#0b1b2b]">
              From operational complexity to accountable execution.
            </h2>

            <p className="text-md leading-[1.65] text-[#607083]">
              Qrbuddy creates a common operating model for turning requests,
              tasks, processes and exceptions into visible, accountable and
              measurable execution.
            </p>
          </div>

          <div className="grid gap-3 lg:grid-cols-5">
            {[
              [
                "01",
                "Request",
                "Capture every service need, task, request or operational exception.",
              ],
              [
                "02",
                "Assign",
                "Route work to the right owner with clear responsibility and TAT/SLA.",
              ],
              [
                "03",
                "Execute",
                "Guide teams through structured workflows and SOP-driven processes.",
              ],
              [
                "04",
                "Verify",
                "Capture evidence, checks, approvals and completion validation.",
              ],
              [
                "05",
                "Improve",
                "Analyse trends, recurring issues and operational gaps to improve performance.",
              ],
            ].map(([n, t, d]) => (
              <div
                className="relative rounded-[20px] border border-[#dce6ee] bg-white p-[22px] shadow-[0_8px_30px_rgba(16,45,70,0.05)]"
                key={n}
              >
                <span className="text-md font-extrabold text-[#155eef]">
                  {n}
                </span>

                <h3 className="my-3 text-[20px] font-extrabold leading-tight tracking-[-0.02em] text-[#0b1b2b]">
                  {t}
                </h3>

                <p className="text-md text-[#607083]">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-[68px] md:py-[92px]" id="modules">
        <div className="mx-auto w-[calc(100%-28px)] max-w-[1180px] md:w-[calc(100%-40px)]">
          <div className="mb-[42px] max-w-[760px]">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#cfe0ee] bg-[#f5faff] px-3 py-2 text-[12px] font-bold uppercase tracking-[0.08em] text-[#15519d]">
              One platform. Nine capabilities.
            </span>
            <h2 className="mt-3.5 mb-3 text-[clamp(32px,4vw,52px)] font-extrabold leading-[1.08] tracking-[-0.035em] text-[#0b1b2b]">
              Everything teams need to execute. Everything leadership needs to
              see.
            </h2>
            <p className="text-md leading-[1.65] text-[#607083]">
              All modules share the same foundation: ownership, workflow,
              SLA/TAT, evidence, escalation and analytics.
            </p>
          </div>
          <div className="grid gap-[18px] md:grid-cols-2 xl:grid-cols-3">
            {modules.map((m) => (
              <ModuleCard key={m.slug} module={m} />
            ))}
          </div>
        </div>
      </section>

      <section id="industries" className="bg-[#f7fafc] py-[72px] md:py-[100px]">
        <div className="mx-auto w-[calc(100%-28px)] max-w-[1180px] md:w-[calc(100%-40px)]">
          {/* Section Header */}
          <div className="mx-auto mb-12 max-w-[780px] text-center md:mb-14">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#cfe0ee] bg-white px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.1em] text-[#15519d] shadow-[0_4px_15px_rgba(16,45,70,0.04)]">
              Built for every industry
            </span>

            <h2 className="mt-5 text-[clamp(34px,4.5vw,56px)] font-extrabold leading-[1.04] tracking-[-0.045em] text-[#0b1b2b]">
              One operating platform.
              <br />
              <span className="text-[#155eef]">Every industry.</span>
            </h2>

            <p className="mx-auto mt-5 max-w-[680px] text-[16px] leading-[1.75] text-[#607083] md:text-[17px]">
              Qrbuddy adapts to the way organizations work — connecting
              requests, workflows, assets, compliance, feedback and operational
              performance in one connected platform.
            </p>
          </div>

          {/* Industry Grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                number: "01",
                title: "Healthcare",
                description:
                  "Coordinate clinical support, facility services, compliance, assets, feedback and administrative workflows.",
                href: "/industries/healthcare",
                icon: "✚",
              },
              {
                number: "02",
                title: "Hospitality",
                description:
                  "Manage guest requests, service operations, maintenance, feedback and back-office workflows.",
                href: "/industries/hospitality",
                icon: "◆",
              },
              {
                number: "03",
                title: "Manufacturing",
                description:
                  "Connect production support, inspections, maintenance, assets, quality and compliance workflows.",
                href: "/industries/manufacturing",
                icon: "▦",
              },
              {
                number: "04",
                title: "Education",
                description:
                  "Streamline campus operations, facilities, requests, assets, compliance and administrative tasks.",
                href: "/industries/education",
                icon: "◇",
              },
              {
                number: "05",
                title: "Retail & Services",
                description:
                  "Bring customer requests, store operations, assets, service workflows and feedback into one system.",
                href: "/industries/retail",
                icon: "□",
              },
              {
                number: "06",
                title: "Corporate & Enterprise",
                description:
                  "Create a unified operating layer across departments, support functions, assets and compliance.",
                href: "/industries/corporate",
                icon: "▤",
              },
            ].map((industry) => (
              <Link
                key={industry.title}
                href={industry.href}
                className="
            group relative overflow-hidden
            rounded-[22px]
            border border-[#dce6ee]
            bg-white
            p-[26px]
            shadow-[0_8px_30px_rgba(16,45,70,0.045)]
            transition-all duration-300
            hover:-translate-y-1
            hover:border-[#bcd3ea]
            hover:shadow-[0_18px_45px_rgba(16,45,70,0.10)]
          "
              >
                {/* Background decoration */}
                <div
                  className="
              pointer-events-none absolute
              -right-10 -top-10
              h-32 w-32
              rounded-full
              bg-[#f3f8ff]
              opacity-0
              transition-opacity duration-300
              group-hover:opacity-100
            "
                />

                <div className="relative">
                  {/* Top row */}
                  <div className="flex items-start justify-between">
                    <div
                      className="
                  flex h-11 w-11 items-center justify-center
                  rounded-xl
                  border border-[#dcecff]
                  bg-[#f4f8ff]
                  text-[19px]
                  font-bold
                  text-[#155eef]
                  transition-all duration-300
                  group-hover:bg-[#155eef]
                  group-hover:text-white
                "
                    >
                      {industry.icon}
                    </div>

                    <span className="text-[11px] font-bold tracking-[0.08em] text-[#a0afbd]">
                      {industry.number}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="mt-7">
                    <h3
                      className="
                  text-[20px]
                  font-extrabold
                  leading-tight
                  tracking-[-0.025em]
                  text-[#0b1b2b]
                "
                    >
                      {industry.title}
                    </h3>

                    <p
                      className="
                  mt-3
                  min-h-[72px]
                  text-[14px]
                  leading-[1.7]
                  text-[#607083]
                "
                    >
                      {industry.description}
                    </p>
                  </div>

                  {/* Bottom */}
                  <div className="mt-6 flex items-center justify-between border-t border-[#edf2f6] pt-5">
                    <span
                      className="
                  text-[12px]
                  font-bold
                  text-[#607083]
                  transition-colors duration-300
                  group-hover:text-[#155eef]
                "
                    >
                      Explore solution
                    </span>

                    <span
                      className="
                  flex h-8 w-8 items-center justify-center
                  rounded-full
                  border border-[#dce6ee]
                  text-[#155eef]
                  transition-all duration-300
                  group-hover:border-[#155eef]
                  group-hover:bg-[#155eef]
                  group-hover:text-white
                "
                    >
                      <ArrowRight
                        size={15}
                        className="transition-transform duration-300 group-hover:translate-x-0.5"
                      />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Bottom CTA / Message */}
          <div
            className="
        mt-10
        flex flex-col items-center justify-between
        gap-5
        rounded-[20px]
        border border-[#dce6ee]
        bg-white
        px-6 py-5
        shadow-[0_6px_25px_rgba(16,45,70,0.04)]
        sm:flex-row
        sm:px-7
      "
          >
            <div className="flex items-center gap-3">
              <div
                className="
            flex h-9 w-9 shrink-0 items-center justify-center
            rounded-full
            bg-[#eef5ff]
            text-[#155eef]
          "
              >
                <CheckCircle2 size={17} />
              </div>

              <p className="text-center text-[13px] leading-5 text-[#607083] sm:text-left">
                Your industry may be different.
                <span className="font-semibold text-[#0b1b2b]">
                  {" "}
                  Your operational challenges don't have to be.
                </span>
              </p>
            </div>

            <Link
              href="/contact"
              className="
          inline-flex shrink-0 items-center gap-2
          rounded-xl
          bg-[#155eef]
          px-4 py-2.5
          text-[12px]
          font-bold
          text-white
          shadow-[0_7px_20px_rgba(21,94,239,0.20)]
          transition-all duration-300
          hover:-translate-y-0.5
          hover:bg-[#0f52d6]
        "
            >
              Talk to our team
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-[68px] md:py-[92px] bg-[#f6fafc]" id="use-cases">
        <div className="mx-auto w-[calc(100%-28px)] max-w-[1180px] md:w-[calc(100%-40px)]">
          <div className="mb-[42px] max-w-[760px]">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#cfe0ee] bg-[#f5faff] px-3 py-2 text-[12px] font-bold uppercase tracking-[0.08em] text-[#15519d]">
              Built around real operational challenges
            </span>
            <h2 className="mt-3.5 mb-3 text-[clamp(32px,4vw,52px)] font-extrabold leading-[1.08] tracking-[-0.035em] text-[#0b1b2b]">
              Wherever work moves between people, departments, locations and
              teams, Qrbuddy creates a common operating layer for execution.
            </h2>
          </div>
          <div className="grid gap-[18px] md:grid-cols-2 xl:grid-cols-3">
            {useCases.map((u) => (
              <Link
                className="group flex min-h-[225px] flex-col rounded-[20px] border border-[#dce6ee] bg-white p-6 shadow-[0_8px_30px_rgba(16,45,70,0.05)] transition hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(16,45,70,0.10)]"
                key={u.slug}
                href={`/use-cases/${u.slug}`}
              >
                <span className="mb-3 grid h-[42px] w-[42px] place-items-center rounded-xl bg-[#eef5ff] text-[#155eef]">
                  <Activity size={21} />
                </span>
                <h3 className="my-3 text-[20px] font-extrabold leading-tight tracking-[-0.02em] text-[#0b1b2b]">
                  {u.title}
                </h3>
                <p className="text-md text-[#607083]">{u.description}</p>
                <span className="mt-3 flex items-center gap-1 text-[13px] font-bold text-[#155eef]">
                  Explore use case <ArrowRight size={14} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-[68px] md:py-[92px]">
        <div className="mx-auto grid w-[calc(100%-28px)] max-w-[1180px] items-center gap-10 md:w-[calc(100%-40px)] lg:grid-cols-2 lg:gap-[50px]">
          <div className="rounded-[28px] border border-[#e2ebf1] bg-[#f4f8fb] p-8">
            <div className="grid gap-3">
              {[
                ["Ownership", "Every workflow has an owner."],
                ["SLA / TAT", "Time is visible before it becomes a problem."],
                ["Evidence", "Execution can be checked, not assumed."],
                ["Escalation", "Exceptions move to the right people."],
                ["Analytics", "Trends expose recurring gaps."],
              ].map(([a, b]) => (
                <div
                  className="rounded-[20px] border border-[#dce6ee] bg-white shadow-[0_8px_30px_rgba(16,45,70,0.05)] p-[18px]"
                  key={a}
                >
                  <b>{a}</b>
                  <div className="text-[#607083] mt-1 text-[13px] text-[#607083]">
                    {b}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#cfe0ee] bg-[#f5faff] px-3 py-2 text-[12px] font-bold uppercase tracking-[0.08em] text-[#15519d]">
              Why Qrbuddy
            </span>
            <h2 className="mt-3.5 mb-3 text-[clamp(32px,4vw,52px)] font-extrabold leading-[1.08] tracking-[-0.035em] text-[#0b1b2b]">
              Stop managing operations through follow-ups.
            </h2>
            <p className="mt-4 text-[#607083] text-[17px] text-[#607083]">
              Qrbuddy turns operational work into structured workflows where
              ownership, timelines, execution and outcomes are visible.
            </p>
            <Link
              href="/qrbuddy"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#155eef] px-[18px] py-[13px] text-md font-bold text-white shadow-[0_8px_22px_rgba(21,94,239,0.22)] transition hover:-translate-y-px mt-4"
            >
              See how the platform works <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}
