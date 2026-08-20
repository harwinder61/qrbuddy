import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Activity,
  Boxes,
  ShieldCheck,
  ClipboardCheck,
  Headphones,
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
          description:
            "Operational software for hospitals. Qrbuddy connects hospital service requests, SOPs, assets, audits, feedback and compliance into measurable workflows.",
          sameAs: ["https://www.intellisiatechnologies.com"],
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: "Qrbuddy",
          applicationCategory: "BusinessApplication",
          operatingSystem: "Web",
          description:
            "Hospital operational excellence platform for SOP-driven, measurable workflows.",
          url: "https://www.intellisiatechnologies.com/qrbuddy",
        }}
      />
      <section className="bg-[radial-gradient(circle_at_75%_25%,rgba(22,184,200,0.15),transparent_26%),radial-gradient(circle_at_18%_10%,rgba(21,94,239,0.12),transparent_28%),linear-gradient(#fff,#f7fbfe)] py-[60px] md:py-[86px] lg:pb-[72px]">
        <div className="mx-auto max-w-[1180px] text-center items-center">
          <div className="mb-10 px-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#cfe0ee] bg-[#f5faff] px-3 py-2 text-[12px] font-bold uppercase tracking-[0.08em] text-[#15519d] mb-4">
              Hospital operational excellence platform
            </span>
            <h1 className="max-w-[1000px] mx-auto font-sans text-3xl md:text-7xl font-extrabold leading-[1.05] tracking-[-0.035em] text-[#0b1b2b]">
              Turn hospital operations into{" "}
              <span className="text-[#155eef]">measurable workflows.</span>
            </h1>
            <p className="max-w-[800px] mx-auto mt-5 text-md leading-[1.65] text-[#607083]">
              Qrbuddy connects service requests, SOPs, assets, audits, feedback
              and compliance in one operational control layer—so teams execute
              with ownership and leadership sees what is happening.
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
            {/* Header */}
            <div className="flex min-h-[68px] items-center justify-between border-b border-slate-200 bg-white px-5 sm:px-6">
              <div className="flex items-center gap-3">
                {/* <div className="grid h-9 w-9 place-items-center rounded-[10px] bg-gradient-to-br from-blue-600 to-blue-400 text-md font-extrabold text-white shadow-[0_6px_14px_rgba(23,105,255,0.22)]">
                  Q
                </div> */}

                {/* <div>
                  <div className="text-[13px] font-bold leading-tight text-slate-800">
                    Qrbuddy
                  </div>

                  <div className="mt-0.5 text-[10px] text-slate-400">
                    Management Command Centre
                  </div>
                </div> */}
              </div>

              <div className="flex items-center gap-2 text-[10px] font-semibold text-slate-500">
                <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_0_4px_rgba(16,185,129,0.10)]" />

                <span>Live operations</span>

                <span className="mx-1 hidden h-4 w-px bg-slate-200 sm:block" />

                <span className="hidden sm:block">Today, 10:42 AM</span>
              </div>
            </div>

            {/* Dashboard body */}
            <div className="p-3 sm:p-5">
              {/* KPI Cards */}
              <div className="grid grid-cols-2 gap-2.5 xl:grid-cols-4">
                {/* Open Requests */}
                <div className="rounded-[15px] border border-slate-200 bg-white p-3.5 shadow-[0_4px_14px_rgba(15,23,42,0.025)] sm:p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-semibold text-slate-500">
                      Open requests
                    </span>

                    <span className="grid h-6 w-6 place-items-center rounded-lg bg-blue-50 text-[10px] font-extrabold text-blue-600">
                      ↗
                    </span>
                  </div>

                  <div className="mt-2 text-[24px] font-extrabold tracking-[-1px] text-slate-800 sm:text-[27px]">
                    128
                  </div>

                  <div className="mt-2 flex items-center gap-1.5 text-[9px]">
                    <span className="font-bold text-emerald-600">↓ 12%</span>

                    <span className="text-slate-400">vs yesterday</span>
                  </div>
                </div>

                {/* SLA Breaches */}
                <div className="rounded-[15px] border border-slate-200 bg-white p-3.5 shadow-[0_4px_14px_rgba(15,23,42,0.025)] sm:p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-semibold text-slate-500">
                      SLA breaches
                    </span>

                    <span className="grid h-6 w-6 place-items-center rounded-lg bg-red-50 text-[10px] font-extrabold text-red-500">
                      !
                    </span>
                  </div>

                  <div className="mt-2 text-[24px] font-extrabold tracking-[-1px] text-slate-800 sm:text-[27px]">
                    07
                  </div>

                  <div className="mt-2 flex items-center gap-1.5 text-[9px]">
                    <span className="font-bold text-red-500">↑ 2</span>

                    <span className="text-slate-400">requires attention</span>
                  </div>
                </div>

                {/* Audit Score */}
                <div className="rounded-[15px] border border-slate-200 bg-white p-3.5 shadow-[0_4px_14px_rgba(15,23,42,0.025)] sm:p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-semibold text-slate-500">
                      Audit score
                    </span>

                    <span className="grid h-6 w-6 place-items-center rounded-lg bg-emerald-50 text-[10px] font-extrabold text-emerald-600">
                      ✓
                    </span>
                  </div>

                  <div className="mt-2 text-[24px] font-extrabold tracking-[-1px] text-slate-800 sm:text-[27px]">
                    94<span className="text-base">%</span>
                  </div>

                  <div className="mt-3 h-1 overflow-hidden rounded-full bg-slate-100">
                    <div className="h-full w-[94%] rounded-full bg-emerald-500" />
                  </div>

                  <div className="mt-2 flex items-center gap-1.5 text-[9px]">
                    <span className="font-bold text-emerald-600">+3.2%</span>

                    <span className="text-slate-400">this month</span>
                  </div>
                </div>

                {/* Asset Health */}
                <div className="rounded-[15px] border border-slate-200 bg-white p-3.5 shadow-[0_4px_14px_rgba(15,23,42,0.025)] sm:p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-semibold text-slate-500">
                      Assets healthy
                    </span>

                    <span className="grid h-6 w-6 place-items-center rounded-lg bg-violet-50 text-[10px] font-extrabold text-violet-600">
                      ◆
                    </span>
                  </div>

                  <div className="mt-2 text-[24px] font-extrabold tracking-[-1px] text-slate-800 sm:text-[27px]">
                    96<span className="text-base">%</span>
                  </div>

                  <div className="mt-3 h-1 overflow-hidden rounded-full bg-slate-100">
                    <div className="h-full w-[96%] rounded-full bg-violet-500" />
                  </div>

                  <div className="mt-2 flex items-center gap-1.5 text-[9px]">
                    <span className="font-bold text-emerald-600">+1.8%</span>

                    <span className="text-slate-400">asset health</span>
                  </div>
                </div>
              </div>

              {/* Charts / SLA */}
              <div className="mt-3 grid gap-3 lg:grid-cols-[1.65fr_0.95fr]">
                {/* Service Requests Chart */}
                <div className="rounded-[15px] border border-slate-200 bg-white p-4 shadow-[0_4px_14px_rgba(15,23,42,0.025)] sm:p-[17px]">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-[11px] font-bold text-slate-800">
                        Service requests
                      </div>

                      <div className="mt-1 text-[8px] text-slate-400">
                        Operational activity
                      </div>
                    </div>

                    <select className="rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-[8px] text-slate-500 outline-none">
                      <option>Last 7 days</option>
                      <option>Last 30 days</option>
                    </select>
                  </div>

                  {/* Chart */}
                  <div className="mt-5 flex h-[175px]">
                    {/* Y Axis */}
                    <div className="flex w-7 flex-col justify-between pb-5 text-[8px] text-slate-400">
                      <span>160</span>
                      <span>120</span>
                      <span>80</span>
                      <span>40</span>
                      <span>0</span>
                    </div>

                    <div className="relative flex-1">
                      {/* Grid */}
                      <div className="absolute inset-x-0 top-0 h-px bg-slate-100" />
                      <div className="absolute inset-x-0 top-1/4 h-px bg-slate-100" />
                      <div className="absolute inset-x-0 top-1/2 h-px bg-slate-100" />
                      <div className="absolute inset-x-0 top-3/4 h-px bg-slate-100" />
                      <div className="absolute inset-x-0 bottom-5 h-px bg-slate-100" />

                      {/* SVG */}
                      <svg
                        viewBox="0 0 600 180"
                        preserveAspectRatio="none"
                        className="absolute inset-0 h-[calc(100%-20px)] w-full text-blue-600"
                      >
                        <defs>
                          <linearGradient
                            id="chartFill"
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

                        <path
                          d="M0 140
                C40 132 55 118 90 124
                S145 92 175 105
                S220 65 250 82
                S300 96 330 68
                S370 54 400 62
                S445 35 470 48
                S525 28 555 40
                S580 20 600 24
                L600 180
                L0 180 Z"
                          fill="url(#chartFill)"
                        />

                        <path
                          d="M0 140
                C40 132 55 118 90 124
                S145 92 175 105
                S220 65 250 82
                S300 96 330 68
                S370 54 400 62
                S445 35 470 48
                S525 28 555 40
                S580 20 600 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="3"
                          vectorEffect="non-scaling-stroke"
                        />

                        <circle cx="555" cy="40" r="5" fill="currentColor" />
                      </svg>

                      {/* X Axis */}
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
                </div>

                {/* SLA */}
                <div className="rounded-[15px] border border-slate-200 bg-white p-4 shadow-[0_4px_14px_rgba(15,23,42,0.025)] sm:p-[17px]">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="text-[11px] font-bold text-slate-800">
                        SLA performance
                      </div>

                      <div className="mt-1 text-[8px] text-slate-400">
                        Current operational status
                      </div>
                    </div>

                    <span className="rounded-md bg-emerald-50 px-2 py-1 text-[8px] font-bold text-emerald-600">
                      94.6% on time
                    </span>
                  </div>

                  {/* Ring */}
                  <div className="relative mx-auto my-5 grid h-[120px] w-[120px] place-items-center rounded-full bg-[conic-gradient(#2873ff_0deg,#2873ff_340deg,#edf1f6_340deg,#edf1f6_360deg)]">
                    <div className="absolute inset-[10px] rounded-full bg-white" />

                    <div className="relative z-10 text-center">
                      <div className="text-xl font-extrabold tracking-tight text-slate-800">
                        94.6%
                      </div>

                      <div className="mt-0.5 text-[8px] text-slate-400">
                        On time
                      </div>
                    </div>
                  </div>

                  {/* SLA Stats */}
                  <div className="grid grid-cols-2 gap-2">
                    <div className="flex items-center gap-2 rounded-lg bg-slate-50 p-2.5">
                      <span className="h-2 w-2 rounded-full bg-emerald-500" />

                      <div>
                        <div className="text-md font-bold text-slate-800">
                          121
                        </div>

                        <div className="mt-0.5 text-[7px] text-slate-400">
                          Within SLA
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 rounded-lg bg-slate-50 p-2.5">
                      <span className="h-2 w-2 rounded-full bg-amber-500" />

                      <div>
                        <div className="text-md font-bold text-slate-800">
                          07
                        </div>

                        <div className="mt-0.5 text-[7px] text-slate-400">
                          Breached
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Section */}
              <div className="mt-3 grid gap-3 lg:grid-cols-[1.2fr_0.8fr]">
                {/* Department Performance */}
                <div className="rounded-[15px] border border-slate-200 bg-white p-4 shadow-[0_4px_14px_rgba(15,23,42,0.025)] sm:p-[17px]">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="text-[11px] font-bold text-slate-800">
                        Department performance
                      </div>

                      <div className="mt-1 text-[8px] text-slate-400">
                        Open workload by department
                      </div>
                    </div>

                    <button className="text-[8px] font-bold text-blue-600">
                      View all
                    </button>
                  </div>

                  <div className="mt-3">
                    {[
                      {
                        name: "Engineering",
                        count: "32 open requests",
                        score: "92%",
                        letter: "E",
                        bg: "bg-blue-50",
                        text: "text-blue-600",
                        width: "92%",
                      },
                      {
                        name: "Housekeeping",
                        count: "28 open requests",
                        score: "88%",
                        letter: "H",
                        bg: "bg-violet-50",
                        text: "text-violet-600",
                        width: "88%",
                      },
                      {
                        name: "Security",
                        count: "19 open requests",
                        score: "96%",
                        letter: "S",
                        bg: "bg-emerald-50",
                        text: "text-emerald-600",
                        width: "96%",
                      },
                    ].map((department) => (
                      <div
                        key={department.name}
                        className="flex items-center justify-between border-b border-slate-100 py-2.5 last:border-0"
                      >
                        <div className="flex items-center gap-2.5">
                          <span
                            className={`grid h-7 w-7 place-items-center rounded-lg text-[9px] font-extrabold ${department.bg} ${department.text}`}
                          >
                            {department.letter}
                          </span>

                          <div>
                            <div className="text-[9px] font-bold text-slate-800">
                              {department.name}
                            </div>

                            <div className="mt-0.5 text-[7px] text-slate-400">
                              {department.count}
                            </div>
                          </div>
                        </div>

                        <div className="w-20">
                          <div className="text-right text-[8px] font-bold text-slate-500">
                            {department.score}
                          </div>

                          <div className="mt-1 h-1 overflow-hidden rounded-full bg-slate-100">
                            <div
                              className="h-full rounded-full bg-blue-600"
                              style={{ width: department.width }}
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Risk & Compliance */}
                <div className="rounded-[15px] border border-slate-200 bg-white p-4 shadow-[0_4px_14px_rgba(15,23,42,0.025)] sm:p-[17px]">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="text-[11px] font-bold text-slate-800">
                        Risk & compliance
                      </div>

                      <div className="mt-1 text-[8px] text-slate-400">
                        Upcoming operational items
                      </div>
                    </div>

                    <span className="rounded-md bg-amber-50 px-2 py-1 text-[8px] font-bold text-amber-600">
                      12 due
                    </span>
                  </div>

                  <div className="mt-3">
                    {[
                      {
                        icon: "!",
                        title: "Compliance renewals",
                        description: "5 items due within 7 days",
                        count: "05",
                        bg: "bg-amber-50",
                        text: "text-amber-600",
                      },
                      {
                        icon: "A",
                        title: "Asset maintenance",
                        description: "4 preventive tasks due",
                        count: "04",
                        bg: "bg-blue-50",
                        text: "text-blue-600",
                      },
                      {
                        icon: "L",
                        title: "Legal cases",
                        description: "3 upcoming hearings",
                        count: "03",
                        bg: "bg-violet-50",
                        text: "text-violet-600",
                      },
                    ].map((item) => (
                      <div
                        key={item.title}
                        className="flex items-center gap-2 border-b border-slate-100 py-2.5 last:border-0"
                      >
                        <span
                          className={`grid h-7 w-7 shrink-0 place-items-center rounded-lg text-[9px] font-extrabold ${item.bg} ${item.text}`}
                        >
                          {item.icon}
                        </span>

                        <div className="min-w-0 flex-1">
                          <div className="text-[9px] font-bold text-slate-800">
                            {item.title}
                          </div>

                          <div className="mt-0.5 truncate text-[7px] text-slate-400">
                            {item.description}
                          </div>
                        </div>

                        <span className="text-[10px] font-extrabold text-slate-600">
                          {item.count}
                        </span>
                      </div>
                    ))}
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
              The hospital operations problem
            </span>
            <h2 className="mt-3.5 mb-3 text-[clamp(32px,4vw,52px)] font-extrabold leading-[1.08] tracking-[-0.035em] text-[#0b1b2b]">
              Clinical excellence depends on operational excellence around it.
            </h2>
            <p className="text-md leading-[1.65] text-[#607083]">
              Hospitals coordinate hundreds of activities across departments,
              vendors and support teams. When complaints, checklists,
              maintenance, audits and compliance rely on disconnected tools and
              manual follow-ups, managers spend time chasing status instead of
              improving operations.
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
              From Operational chaos to operational clarity.
            </h2>
            <p className="text-md leading-[1.65] text-[#607083]">
              Qrbuddy moves hospital operations from person-dependent follow-up
              to process-driven execution.
            </p>
          </div>
          <div className="grid gap-3 lg:grid-cols-5">
            {[
              [
                "01",
                "Request",
                "Capture every service need, task or exception.",
              ],
              ["02", "Assign", "Route it to the right owner with TAT/SLA."],
              ["03", "Execute", "Guide teams through SOP-driven workflows."],
              ["04", "Verify", "Capture evidence, checks and validation."],
              ["05", "Improve", "Analyse trends, gaps and recurring failures."],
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
              Everything support teams need to execute. Everything leadership
              needs to see.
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
      {/* <section className="py-[68px] md:py-[92px]">
        <div className="mx-auto grid w-[calc(100%-28px)] max-w-[1180px] items-center gap-10 md:w-[calc(100%-40px)] lg:grid-cols-2 lg:gap-[50px]">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#cfe0ee] bg-[#f5faff] px-3 py-2 text-[12px] font-bold uppercase tracking-[0.08em] text-[#15519d]">
              Management command centre
            </span>
            <h2 className="text-[clamp(34px,4vw,52px)]">
              One operational truth across the hospital.
            </h2>
            <p className="text-[#607083] text-[17px] leading-[1.75] text-[#607083]">
              Leadership can see service, people, assets, quality, risk and
              operational exceptions in one place—without chasing updates across
              departments.
            </p>
            <div className="mt-[22px] grid gap-3.5">
              <div className="flex items-start gap-3">
                <span className="grid h-[25px] w-[25px] shrink-0 place-items-center rounded-full bg-[#dff7ed] text-[#0c8c60]">
                  ✓
                </span>
                <div>
                  <b>Service</b>
                  <span>Open requests, SLA breaches, TAT and escalations.</span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="grid h-[25px] w-[25px] shrink-0 place-items-center rounded-full bg-[#dff7ed] text-[#0c8c60]">
                  ✓
                </span>
                <div>
                  <b>People</b>
                  <span>
                    Task ownership, workload and departmental performance.
                  </span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="grid h-[25px] w-[25px] shrink-0 place-items-center rounded-full bg-[#dff7ed] text-[#0c8c60]">
                  ✓
                </span>
                <div>
                  <b>Assets</b>
                  <span>Asset health, PPM, breakdowns and AMC/CMC.</span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="grid h-[25px] w-[25px] shrink-0 place-items-center rounded-full bg-[#dff7ed] text-[#0c8c60]">
                  ✓
                </span>
                <div>
                  <b>Quality & risk</b>
                  <span>
                    Audit scores, CAPA, feedback, compliance and legal cases.
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="rounded-[28px] border border-[#e2ebf1] bg-[#f4f8fb] p-8">
            <div className="flex items-center justify-between">
              <b>Operational snapshot</b>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#cfe0ee] bg-[#f5faff] px-3 py-2 text-[12px] font-bold uppercase tracking-[0.08em] text-[#15519d]">
                Today
              </span>
            </div>
            {[
              ["Service", "128 open requests", "12 SLA at risk"],
              ["People", "42 active owners", "8 overloaded"],
              ["Assets", "96% healthy", "14 PPM due"],
              ["Risk", "12 compliance due", "3 legal dates"],
            ].map((x) => (
              <div
                key={x[0]}
                className="flex items-center justify-between gap-3 border-b border-[#dce6ee] py-[18px] last:border-0"
              >
                <div>
                  <b>{x[0]}</b>
                  <div className="text-[#607083] mt-1 text-[13px] text-[#607083]">
                    {x[1]}
                  </div>
                </div>
                <span className="text-md font-bold text-[#155eef]">{x[2]}</span>
              </div>
            ))}
          </div>
        </div>
      </section> */}
      <section
        className="py-[68px] md:py-[92px] bg-[#f6fafc]"
        id="use-cases"
       
      >
        <div className="mx-auto w-[calc(100%-28px)] max-w-[1180px] md:w-[calc(100%-40px)]">
          <div className="mb-[42px] max-w-[760px]">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#cfe0ee] bg-[#f5faff] px-3 py-2 text-[12px] font-bold uppercase tracking-[0.08em] text-[#15519d]">
              Built around hospital outcomes
            </span>
            <h2 className="mt-3.5 mb-3 text-[clamp(32px,4vw,52px)] font-extrabold leading-[1.08] tracking-[-0.035em] text-[#0b1b2b]">
              Use Qrbuddy where operational complexity is highest.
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
                <p className="text-md text-[#607083]">
                  {u.description}
                </p>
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
              From person-dependent operations to process-driven operations.
            </h2>
            <p className="mt-4 text-[#607083] text-[17px] text-[#607083]">
              The goal is not another dashboard. It is a system that makes
              hospital processes executable, accountable and measurable.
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
