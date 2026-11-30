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
  Bell,
  Package,
  MoreHorizontal,
  TrendingUp,
  Layers,
} from "lucide-react";
import { modules, useCases } from "@/lib/data";
import { ModuleCard } from "@/components/ModuleCard";
import { CTA } from "@/components/CTA";
import { JsonLd } from "@/components/JsonLd";
import OperationalTicker from "@/components/OperationalTicker";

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

// Dashboard data
const metrics = [
  { value: "01", label: "Connected platform" },
  { value: "09+", label: "Operational capabilities" },
  { value: "360°", label: "Operational visibility" },
  { value: "All", label: "Industries supported" },
];

function DashboardPreview() {
  const kpis = [
    {
      label: "Open work",
      value: "128",
      change: "12% less than yesterday",
      icon: Activity,
      iconBg: "bg-blue-50",
      iconColor: "text-blue-600",
      trend: "↓ 12%",
      trendColor: "text-emerald-600",
      accent: "from-blue-500 to-indigo-500",
    },
    {
      label: "Overdue",
      value: "07",
      change: "Require attention",
      icon: Clock3,
      iconBg: "bg-amber-50",
      iconColor: "text-amber-600",
      trend: "↑ 2",
      trendColor: "text-red-500",
      accent: "from-amber-400 to-orange-500",
    },
    {
      label: "SLA compliance",
      value: "94%",
      change: "Above target",
      icon: CheckCircle2,
      iconBg: "bg-emerald-50",
      iconColor: "text-emerald-600",
      trend: "Healthy",
      trendColor: "text-emerald-600",
      accent: "from-emerald-400 to-teal-500",
    },
    {
      label: "Process adherence",
      value: "96%",
      change: "Across all teams",
      icon: ClipboardCheck,
      iconBg: "bg-violet-50",
      iconColor: "text-violet-600",
      trend: "+3.2%",
      trendColor: "text-violet-600",
      accent: "from-violet-500 to-purple-500",
    },
  ];

  const health = [
    {
      label: "Service delivery",
      value: 92,
      color: "bg-blue-500",
      icon: Activity,
    },
    { label: "Team execution", value: 88, color: "bg-violet-500", icon: Users },
    {
      label: "Asset readiness",
      value: 96,
      color: "bg-amber-500",
      icon: Wrench,
    },
    {
      label: "Compliance",
      value: 94,
      color: "bg-emerald-500",
      icon: ShieldCheck,
    },
  ];

  const recentActivity = [
    {
      title: "Maintenance request",
      department: "Facility · Building A",
      status: "In progress",
      statusClass: "bg-blue-50 text-blue-700",
      time: "10:42 AM",
      icon: Wrench,
      iconClass: "bg-blue-50 text-blue-600",
    },
    {
      title: "Daily safety checklist",
      department: "Operations · Floor 2",
      status: "Completed",
      statusClass: "bg-emerald-50 text-emerald-700",
      time: "10:28 AM",
      icon: ClipboardCheck,
      iconClass: "bg-emerald-50 text-emerald-600",
    },
    {
      title: "Asset inspection",
      department: "Engineering · Unit 04",
      status: "Pending",
      statusClass: "bg-amber-50 text-amber-700",
      time: "10:15 AM",
      icon: Package,
      iconClass: "bg-amber-50 text-amber-600",
    },
  ];

  const summary = [
    { label: "Completed today", value: "184", color: "text-slate-900" },
    { label: "Active workflows", value: "42", color: "text-slate-900" },
    { label: "Exceptions", value: "11", color: "text-orange-600" },
    { label: "On-time completion", value: "94.2%", color: "text-emerald-600" },
  ];

  return (
    <div className="qrb-dashboard relative mx-auto w-full max-w-[1200px]">
      {/* Ambient background glow */}
      <div className="pointer-events-none absolute -inset-10 -z-10 rounded-[50px] bg-gradient-to-br from-violet-400/20 via-blue-300/10 to-transparent blur-[70px]" />

      {/* Floating dashboard frame */}
      <div className="qrb-dashboard-frame relative rounded-[22px] border border-white/80 p-[7px] shadow-[0_35px_100px_rgba(37,27,80,0.24),0_10px_30px_rgba(37,27,80,0.10)] ring-1 ring-[#ddd5f5] sm:rounded-[27px] sm:p-[9px]">
        {/* Window controls */}
        <div className="flex h-9 items-center justify-between px-3 sm:h-11 sm:px-4">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff6b6b]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#ffc857]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#45c99a]" />
          </div>

          <div className="flex items-center gap-2 text-[8px] font-semibold tracking-[0.16em] sm:text-[9px]">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400 text-black" />
            QRBUDDY · COMMAND CENTRE
          </div>

          <div className="w-8" />
        </div>

        {/* Application window */}
        <div className="overflow-hidden rounded-[15px] bg-[#f6f7fb]">
          {/* HEADER */}
          <div className="flex items-center justify-between border-b border-slate-200/80 bg-white px-3 py-3 sm:px-5 sm:py-4">
            <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
              <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-[#805cff] to-[#5934df] text-sm font-black text-white shadow-[0_5px_15px_rgba(112,75,250,0.3)]">
                Q
              </div>

              <div className="min-w-0">
                <p className="text-[12px] font-extrabold tracking-tight text-slate-900 sm:text-[13px]">
                  Qrbuddy
                </p>
                <p className="truncate text-[8px] font-medium text-slate-400 sm:text-[9px]">
                  Operations Command Centre
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2 sm:gap-3">
              <div className="hidden items-center gap-1.5 rounded-full border border-emerald-100 bg-emerald-50 px-2.5 py-1.5 sm:flex">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                <span className="text-[9px] font-bold text-emerald-700">
                  Live
                </span>
              </div>

              <div className="hidden h-5 w-px bg-slate-200 sm:block" />

              <span className="hidden text-[9px] font-medium text-slate-400 md:block">
                Today · 10:42 AM
              </span>

              <button className="relative grid h-8 w-8 place-items-center rounded-lg border border-slate-200 bg-white text-slate-500 transition hover:border-violet-200 hover:bg-violet-50 hover:text-violet-600">
                <Bell className="h-3.5 w-3.5" />
                <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-red-500 ring-2 ring-white" />
              </button>

              <div className="grid h-8 w-8 place-items-center rounded-full bg-violet-100 text-[9px] font-extrabold text-violet-700">
                AD
              </div>
            </div>
          </div>

          {/* DASHBOARD BODY */}
          <div className="bg-[#f6f7fb] p-3 sm:p-5">
            {/* Page heading */}
            <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <div className="mb-1 flex items-center gap-2">
                  <span className="text-[8px] font-bold uppercase tracking-[0.14em] text-violet-500">
                    WORKSPACE / OVERVIEW
                  </span>
                  <span className="h-1 w-1 rounded-full bg-slate-300" />
                  <span className="text-[8px] font-medium text-slate-400">
                    Dashboard
                  </span>
                </div>

                <h3 className="text-[14px] font-extrabold tracking-tight text-slate-900 sm:text-[17px]">
                  Good morning, Admin <span>✦</span>
                </h3>

                <p className="mt-1 text-[9px] text-slate-400 sm:text-[10px]">
                  Here's what's happening across your organisation today.
                </p>
              </div>

              <button className="flex w-fit items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-[9px] font-semibold text-slate-500 shadow-sm transition hover:border-violet-200 hover:text-violet-600">
                Last 7 days
                <ChevronDown className="h-3 w-3" />
              </button>
            </div>

            {/* KPI CARDS */}
            <div className="grid grid-cols-2 gap-2.5 xl:grid-cols-4">
              {kpis.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.label}
                    style={{ animationDelay: `${index * 100}ms` }}
                    className="qrb-reveal group relative overflow-hidden rounded-xl border border-slate-200/80 bg-white p-3 shadow-[0_2px_8px_rgba(15,23,42,0.025)] transition duration-500 hover:-translate-y-1 hover:border-violet-200 hover:shadow-[0_15px_35px_rgba(76,56,150,0.10)] sm:rounded-2xl sm:p-4"
                  >
                    <div
                      className={`absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${item.accent} opacity-0 transition group-hover:opacity-100`}
                    />

                    <div className="flex items-center justify-between">
                      <div
                        className={`flex h-8 w-8 items-center justify-center rounded-xl ${item.iconBg} ${item.iconColor} transition duration-300 group-hover:scale-110`}
                      >
                        <Icon className="h-4 w-4" />
                      </div>

                      <ArrowUpRight className="h-3.5 w-3.5 text-slate-300 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-violet-500" />
                    </div>

                    <div className="mt-4">
                      <p className="text-[8px] font-bold uppercase tracking-[0.09em] text-slate-400 sm:text-[9px]">
                        {item.label}
                      </p>

                      <p className="qrb-number mt-1 text-[25px] font-black tracking-[-0.055em] text-slate-900 sm:text-[29px]">
                        {item.value}
                      </p>
                    </div>

                    <div className="mt-2 flex flex-wrap items-center gap-1.5">
                      <span
                        className={`text-[8px] font-extrabold ${item.trendColor}`}
                      >
                        {item.trend}
                      </span>
                      <span className="text-[8px] text-slate-400">
                        {item.change}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* ANALYTICS ROW */}
            <div className="mt-3 grid gap-3 lg:grid-cols-[1.65fr_0.9fr]">
              {/* ACTIVITY CHART */}
              <div className="qrb-reveal rounded-2xl border border-slate-200/80 bg-white p-3.5 shadow-[0_3px_12px_rgba(15,23,42,0.025)] sm:p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="text-[11px] font-extrabold text-slate-900 sm:text-[12px]">
                      Operational activity
                    </h4>
                    <p className="mt-1 text-[8px] text-slate-400 sm:text-[9px]">
                      Requests and completed work
                    </p>
                  </div>

                  <button className="grid h-7 w-7 place-items-center rounded-lg text-slate-400 transition hover:bg-slate-50 hover:text-violet-600">
                    <MoreHorizontal className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-4 flex items-center gap-4">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.45)]" />
                    <span className="text-[8px] font-medium text-slate-400">
                      Requests
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.35)]" />
                    <span className="text-[8px] font-medium text-slate-400">
                      Completed
                    </span>
                  </div>
                </div>

                {/* Animated chart */}
                <div className="relative mt-5 h-[145px] sm:h-[175px]">
                  <div className="absolute inset-0 flex flex-col justify-between">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <span
                        key={n}
                        className="border-t border-dashed border-slate-100"
                      />
                    ))}
                  </div>

                  <svg
                    viewBox="0 0 700 180"
                    preserveAspectRatio="none"
                    className="absolute inset-0 h-full w-full overflow-visible"
                    role="img"
                    aria-label="Illustrative operational activity chart"
                  >
                    <defs>
                      <linearGradient
                        id="qrbChartBlue"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="0%"
                          stopColor="#3b82f6"
                          stopOpacity=".24"
                        />
                        <stop
                          offset="100%"
                          stopColor="#3b82f6"
                          stopOpacity="0"
                        />
                      </linearGradient>

                      <linearGradient
                        id="qrbChartGreen"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="0%"
                          stopColor="#10b981"
                          stopOpacity=".13"
                        />
                        <stop
                          offset="100%"
                          stopColor="#10b981"
                          stopOpacity="0"
                        />
                      </linearGradient>
                    </defs>

                    <path
                      className="qrb-chart-area"
                      d="M0 125 C55 115 70 95 120 105 C170 115 185 75 230 82 C280 90 300 55 345 68 C395 82 415 45 460 55 C510 65 530 32 575 47 C620 62 650 38 700 25 L700 180 L0 180 Z"
                      fill="url(#qrbChartBlue)"
                    />

                    <path
                      className="qrb-chart-line"
                      d="M0 125 C55 115 70 95 120 105 C170 115 185 75 230 82 C280 90 300 55 345 68 C395 82 415 45 460 55 C510 65 530 32 575 47 C620 62 650 38 700 25"
                      fill="none"
                      stroke="#3b82f6"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />

                    <path
                      className="qrb-chart-line qrb-chart-line-delay"
                      d="M0 150 C55 140 75 125 120 135 C165 145 185 110 230 118 C280 126 300 95 345 105 C390 115 420 82 460 95 C510 105 530 70 575 82 C620 94 650 72 700 60"
                      fill="none"
                      stroke="#10b981"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeDasharray="5 5"
                    />

                    <circle
                      cx="575"
                      cy="47"
                      r="5"
                      fill="#3b82f6"
                      stroke="white"
                      strokeWidth="3"
                      className="qrb-chart-dot"
                    />
                  </svg>

                  <div className="absolute inset-x-0 bottom-0 flex justify-between text-[8px] text-slate-400">
                    {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(
                      (day) => (
                        <span key={day}>{day}</span>
                      ),
                    )}
                  </div>
                </div>
              </div>

              {/* OPERATIONAL HEALTH */}
              <div className="qrb-reveal rounded-2xl border border-slate-200/80 bg-white p-3.5 shadow-[0_3px_12px_rgba(15,23,42,0.025)] sm:p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="text-[11px] font-extrabold text-slate-900 sm:text-[12px]">
                      Operational health
                    </h4>
                    <p className="mt-1 text-[8px] text-slate-400">
                      Performance across key areas
                    </p>
                  </div>

                  <span className="rounded-full bg-emerald-50 px-2 py-1 text-[8px] font-bold text-emerald-600">
                    Healthy
                  </span>
                </div>

                <div className="mt-5 space-y-4">
                  {health.map((item, index) => {
                    const Icon = item.icon;

                    return (
                      <div
                        key={item.label}
                        className="qrb-progress-item"
                        style={{ animationDelay: `${index * 150}ms` }}
                      >
                        <div className="mb-2 flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="grid h-7 w-7 place-items-center rounded-lg bg-slate-50 text-slate-500">
                              <Icon className="h-3.5 w-3.5" />
                            </div>
                            <span className="text-[8px] font-bold text-slate-600 sm:text-[9px]">
                              {item.label}
                            </span>
                          </div>

                          <span className="text-[9px] font-extrabold text-slate-800">
                            {item.value}%
                          </span>
                        </div>

                        <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
                          <div
                            className={`qrb-progress-fill h-full rounded-full ${item.color}`}
                            style={
                              {
                                "--progress-width": `${item.value}%`,
                                animationDelay: `${500 + index * 180}ms`,
                              } as React.CSSProperties
                            }
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Alert */}
                <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-amber-100 bg-gradient-to-r from-amber-50 to-orange-50 p-3">
                  <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600" />
                  <div>
                    <p className="text-[9px] font-bold text-amber-800">
                      7 items need attention
                    </p>
                    <p className="mt-1 text-[8px] leading-4 text-amber-700">
                      Review overdue work before the next SLA checkpoint.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* RECENT ACTIVITY */}
            <div className="qrb-reveal mt-3 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_3px_12px_rgba(15,23,42,0.025)]">
              <div className="flex items-center justify-between border-b border-slate-100 px-3.5 py-3 sm:px-4">
                <div>
                  <h4 className="text-[10px] font-extrabold text-slate-900 sm:text-[11px]">
                    Recent activity
                  </h4>
                  <p className="mt-0.5 text-[8px] text-slate-400">
                    Latest updates from your teams
                  </p>
                </div>

                <button className="text-[8px] font-bold text-violet-600 transition hover:text-violet-800">
                  View all <ArrowUpRight className="ml-0.5 inline h-3 w-3" />
                </button>
              </div>

              <div className="divide-y divide-slate-100 px-3.5 sm:px-4">
                {recentActivity.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.title}
                      style={{ animationDelay: `${index * 120}ms` }}
                      className="qrb-activity-row flex items-center justify-between gap-2 py-3 transition hover:bg-violet-50/40"
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <div
                          className={`grid h-8 w-8 shrink-0 place-items-center rounded-xl ${item.iconClass}`}
                        >
                          <Icon className="h-3.5 w-3.5" />
                        </div>

                        <div className="min-w-0">
                          <p className="truncate text-[9px] font-bold text-slate-700">
                            {item.title}
                          </p>
                          <p className="mt-0.5 truncate text-[8px] text-slate-400">
                            {item.department}
                          </p>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
                        <span
                          className={`rounded-full px-2 py-1 text-[7px] font-bold ${item.statusClass}`}
                        >
                          {item.status}
                        </span>
                        <span className="hidden text-[8px] text-slate-400 sm:block">
                          {item.time}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* BOTTOM SUMMARY */}
            <div className="mt-3 grid grid-cols-2 gap-2.5 xl:grid-cols-4">
              {summary.map((item, index) => (
                <div
                  key={item.label}
                  style={{ animationDelay: `${index * 100}ms` }}
                  className="qrb-reveal rounded-xl border border-slate-200/80 bg-white px-3 py-3 transition duration-300 hover:-translate-y-0.5 hover:shadow-md sm:px-3.5"
                >
                  <p className="text-[7px] font-bold uppercase tracking-[0.07em] text-slate-400 sm:text-[8px]">
                    {item.label}
                  </p>
                  <p
                    className={`mt-1 text-[17px] font-black tracking-tight ${item.color}`}
                  >
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* FLOATING ACTIVITY NOTIFICATION */}
      <div className="qrb-floating-notification absolute -bottom-5 left-1/2 z-30 flex w-max max-w-[95%] -translate-x-1/2 items-center gap-3 rounded-full border border-white/80 bg-white/95 px-4 py-3 shadow-[0_15px_45px_rgba(43,28,95,0.18)] backdrop-blur-xl sm:bottom-8 sm:left-auto sm:right-[-20px] sm:translate-x-0 sm:px-5">
        <div className="relative grid h-9 w-9 shrink-0 place-items-center rounded-full bg-violet-100 text-violet-600">
          <span className="absolute inset-0 animate-ping rounded-full bg-violet-300/30" />
          <Activity className="relative h-4 w-4" />
        </div>

        <div>
          <p className="text-[11px] font-extrabold text-[#5736d9] sm:text-[13px]">
            New activity · Operations
          </p>
          <p className="mt-0.5 text-[9px] text-slate-500">
            Work updated across your teams
          </p>
        </div>

        <span className="ml-1 h-2 w-2 shrink-0 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.65)]" />
      </div>

      {/* FLOATING STATUS PILL */}
      <div className="qrb-status-pill absolute -left-5 top-[23%] z-20 hidden items-center gap-2 rounded-xl border border-white/80 bg-white/95 px-3 py-2.5 shadow-[0_12px_35px_rgba(43,28,95,0.13)] backdrop-blur-xl xl:flex">
        <span className="grid h-7 w-7 place-items-center rounded-lg bg-emerald-50 text-emerald-600">
          <CheckCircle2 size={14} />
        </span>
        <div>
          <p className="text-[9px] font-extrabold text-slate-800">
            SLA healthy
          </p>
          <p className="text-[8px] text-slate-400">94% compliance</p>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      {/* STRUCTURED DATA */}

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Intellisia Technologies",
          url: "https://www.https://resources.qrbuddy.in",
          logo: "https://www.https://resources.qrbuddy.in/logo.png",
          description:
            "Intellisia Technologies develops operational software that helps organizations connect workflows, accountability, evidence and continuous improvement.",
          sameAs: ["https://www.https://resources.qrbuddy.in"],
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
          url: "https://qrbuddy.in",
          description:
            "Qrbuddy is an operational control platform that connects requests, workflows, SOPs, assets, audits, compliance, feedback and performance in one connected system for organizations across industries.",
          provider: {
            "@type": "Organization",
            name: "Intellisia Technologies",
            url: "https://www.https://resources.qrbuddy.in",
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

      {/* HERO SECTION */}

      <section className="relative isolate overflow-hidden bg-[#faf9ff] pt-24 pb-0 md:pt-28">
        {/* Background atmosphere */}
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute -left-40 top-20 h-[520px] w-[520px] rounded-full bg-[#7652ff]/[0.07] blur-[110px]" />
          <div className="absolute right-0 top-10 h-[500px] w-[500px] rounded-full bg-[#b9a7ff]/[0.12] blur-[120px]" />
          <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-white/80 to-transparent" />
        </div>

        {/* MAIN HERO CONTENT */}
        <div className="mx-auto max-w-[1450px] px-5 sm:px-8 lg:px-12">
          {/* TOP CONTENT */}
          <div className="relative z-10 mx-auto max-w-[1050px] text-center">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#e4dcff] bg-white/80 px-3.5 py-2 text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#155dfc] shadow-sm backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-blue-600 shadow-[0_0_0_4px_rgba(118,82,255,0.12)]" />
              THE OPERATING SYSTEM FOR EXECUTION
            </div>

            <h1 className="mx-auto max-w-[1000px] text-[clamp(40px,6vw,76px)] font-extrabold leading-[1.02] tracking-[-0.07em] text-[#17152b]">
              One operations platform.
              <br />
              <span className="bg-gradient-to-r from-[#155dfc] via-[#3e5eee] to-[#8878ff] bg-clip-text text-transparent">
                Every workflow, SOP and audit.
              </span>
            </h1>

            <p className="mx-auto mt-7 max-w-[970px] text-[16px] leading-[1.6] text-[#596078] sm:text-[17px] md:text-[19px]">
              Bring requests, workflows, SOPs, assets, audits and compliance
              together in one operations management software. Give every team
              clear ownership, SLA tracking and real-time visibility, so work
              keeps moving and you stay audit-ready.
            </p>

            {/* CTA BUTTONS */}
            <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#155dfc] to-[#3f30e9] px-8 py-[17px] text-[15px] font-extrabold text-white shadow-[0_14px_35px_rgba(103,65,239,0.28)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_45px_rgba(103,65,239,0.36)] sm:w-auto"
              >
                Book a demo <ArrowRight size={17} />
              </Link>

              <Link
                href="#modules"
                className="inline-flex items-center justify-center gap-2 text-[15px] font-bold text-[#155dfc] underline decoration-[#b9a8ff] decoration-2 underline-offset-8 transition hover:text-[#3920a9]"
              >
                Explore platform
              </Link>
            </div>

            {/* TRUST METRICS */}
            <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-5 sm:gap-x-12">
              {[
                { value: "40+", label: "Live organisations" },
                { value: "10,00,000+", label: "QR scans" },
                { value: "15+", label: "Cities Served" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-2.5 text-left"
                >
                  <span className="text-[18px] font-black tracking-[-0.06em] text-[#155dfc] sm:text-[20px]">
                    {item.value}
                  </span>
                  <span className="max-w-[200px] text-[14px] font-semibold leading-[1.5] text-[#697087] sm:text-[14px]">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* DASHBOARD BELOW CONTENT */}
          <div className="relative mx-auto mt-8 w-full max-w-[1200px] pb-8 md:mt-20 lg:mt-14">
            <div className="pointer-events-none absolute -inset-10 -z-10 rounded-full bg-[#9878ff]/10 blur-[100px]" />

            <DashboardPreview />
          </div>
        </div>

        {/* METRICS STRIP */}
        {/* <div className="mx-auto mt-8 max-w-[1450px] border-t border-[#ded9ed] px-5 py-7 sm:mt-12 sm:px-8 md:py-8 lg:px-12">
    <div className="grid grid-cols-2 gap-x-5 gap-y-6 md:grid-cols-4 md:gap-5">
      {metrics.map((item, index) => (
        <div
          key={item.label}
          className={`flex items-center gap-3 ${
            index !== 0 ? "md:border-l md:border-[#e3deed] md:pl-6" : ""
          }`}
        >
          <span className="text-[29px] font-black tracking-[-0.06em] text-[#5835d9] md:text-[36px]">
            {item.value}
          </span>

          <span className="max-w-[120px] text-[11px] leading-5 text-[#626a80] md:text-[13px]">
            {item.label}
          </span>
        </div>
      ))}
    </div>
  </div> */}
      </section>

      {/* OPERATIONAL SERVICES TICKER */}
      <OperationalTicker />

      {/* OPERATIONAL CHALLENGES */}

      <section className="relative isolate overflow-hidden bg-[#faf9ff] py-20 md:py-28">
        {/* Background atmosphere */}
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute -left-40 top-20 h-[420px] w-[420px] rounded-full bg-[#155dfc]/[0.055] blur-[110px]" />
          <div className="absolute -right-40 bottom-0 h-[480px] w-[480px] rounded-full bg-[#155dfc]/[0.10] blur-[120px]" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-white/70 to-transparent" />
        </div>

        <div className="mx-auto w-[calc(100%-28px)] max-w-[1280px] md:w-[calc(100%-40px)]">
          {/* SECTION INTRO */}
          <div className="mb-14 max-w-[900px] md:mb-8">
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#e4dcff] bg-white/80 px-4 py-2.5 shadow-[0_4px_15px_rgba(91,62,185,0.05)] backdrop-blur">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#155dfc] opacity-40" />
                <span className="relative h-2 w-2 rounded-full bg-[#155dfc]" />
              </span>
              <span className="text-[10px] font-extrabold uppercase tracking-[0.17em] text-[#155dfc] sm:text-[11px]">
                The operational complexity problem
              </span>
            </div>

            <h2 className="text-[clamp(34px,5vw,59px)] font-extrabold leading-[1.08] tracking-[-0.055em] text-[#17152b]">
              Your organisation runs on people.
              <br className="hidden sm:block" />
              <span className="bg-gradient-to-r from-[#155dfc] via-[#155dfc] to-[#155dfc] bg-clip-text text-transparent">
                Your operations need a system.
              </span>
            </h2>

            <p className="mt-6 max-w-[720px] text-[15px] leading-[1.85] text-[#626a80] sm:text-[16px] md:text-[17px]">
              Across teams, departments and locations, everyday work becomes
              difficult to coordinate when requests, tasks, processes and
              accountability live in disconnected systems.
            </p>
          </div>

          {/* CHALLENGE CARDS */}
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {problemCards.map(({ t, d, Icon }, index) => (
              <div
                key={t}
                className="group relative overflow-hidden rounded-[22px] border border-[#e7e2f2] bg-white/90 p-6 shadow-[0_8px_35px_rgba(40,30,80,0.035)] backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-[#cfc0ff] hover:shadow-[0_24px_55px_rgba(91,62,185,0.11)] sm:p-7"
              >
                {/* Hover background glow */}
                <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#155dfc]/[0.055] blur-2xl transition duration-500 group-hover:bg-[#155dfc]/[0.13]" />

                {/* Top row */}
                <div className="relative mb-7 flex items-center justify-between">
                  <div className="grid h-[52px] w-[52px] place-items-center rounded-[16px] border border-[#e8e1ff] bg-gradient-to-br from-[#f5f1ff] to-[#eeebff] text-[#155dfc] shadow-[0_5px_15px_rgba(104,69,233,0.07)] transition-all duration-500 group-hover:scale-110 group-hover:rotate-[-4deg] group-hover:shadow-[0_10px_25px_rgba(104,69,233,0.15)]">
                    <Icon size={23} strokeWidth={1.8} />
                  </div>

                  <span className="text-[10px] font-extrabold tracking-[0.12em] text-[#c2b8dd] transition-colors duration-300 group-hover:text-[#155dfc]">
                    0{index + 1}
                  </span>
                </div>

                {/* Content */}
                <div className="relative">
                  <h3 className="mb-3 text-[19px] font-extrabold tracking-[-0.035em] text-[#17152b] transition-colors duration-300 group-hover:text-[#155dfc] sm:text-[21px]">
                    {t}
                  </h3>

                  <p className="text-[13px] leading-[1.85] text-[#697087] sm:text-[14px]">
                    {d}
                  </p>
                </div>

                {/* Bottom accent */}
                <div className="mt-7 h-[3px] w-10 rounded-full bg-gradient-to-r from-[#155dfc] to-[#b9a7ff] transition-all duration-500 group-hover:w-full" />
              </div>
            ))}
          </div>

          {/* BOTTOM STATEMENT */}
          <div className="mt-10 flex flex-col items-center justify-between gap-5 rounded-[22px] border border-[#e5def8] bg-white/75 px-6 py-6 shadow-[0_8px_30px_rgba(40,30,80,0.035)] backdrop-blur-sm sm:flex-row sm:px-8">
            <div className="flex items-center gap-4">
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#f0ebff] text-[#155dfc]">
                <Activity size={21} />
              </div>

              <div>
                <h3 className="text-[14px] font-extrabold text-[#17152b] sm:text-[15px]">
                  Disconnected work creates operational blind spots.
                </h3>
                <p className="mt-1 text-[11px] leading-5 text-[#697087] sm:text-[12px]">
                  Bring every process, team and action into one connected
                  platform.
                </p>
              </div>
            </div>

            <Link
              href="#modules"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-[#155dfc] to-[#155dfc] px-6 py-3.5 text-[12px] font-extrabold text-white shadow-[0_8px_22px_rgba(103,65,239,0.20)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_13px_30px_rgba(103,65,239,0.30)]"
            >
              Discover the platform
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* OPERATING MODEL */}

      <section className="relative isolate overflow-hidden bg-white py-20 md:py-28">
        {/* BACKGROUND ATMOSPHERE */}
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute -right-40 top-0 h-[500px] w-[500px] rounded-full bg-[#155dfc]/[0.055] blur-[120px]" />
          <div className="absolute -left-40 bottom-0 h-[450px] w-[450px] rounded-full bg-[#b9a7ff]/[0.09] blur-[120px]" />

          <div
            className="absolute inset-0 opacity-[0.20]"
            style={{
              backgroundImage:
                "radial-gradient(#b7a7e8 0.7px, transparent 0.7px)",
              backgroundSize: "24px 24px",
              maskImage: "linear-gradient(to bottom, black, transparent 75%)",
            }}
          />
        </div>

        <div className="mx-auto w-[calc(100%-28px)] max-w-[1280px] md:w-[calc(100%-40px)]">
          {/* SECTION INTRO */}
          <div className="mx-auto mb-16 max-w-[850px] text-center md:mb-10">
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#e4dcff] bg-white/85 px-4 py-2.5 shadow-[0_4px_15px_rgba(91,62,185,0.05)] backdrop-blur">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#155dfc] opacity-40" />
                <span className="relative h-2 w-2 rounded-full bg-[#155dfc]" />
              </span>

              <span className="text-[10px] font-extrabold uppercase tracking-[0.17em] text-[#155dfc] sm:text-[11px]">
                One operating model
              </span>
            </div>

            <h2 className="text-[clamp(34px,5vw,59px)] font-extrabold leading-[1.08] tracking-[-0.055em] text-[#17152b]">
              From operational complexity
              <br className="hidden sm:block" />
              to{" "}
              <span className="bg-gradient-to-r from-[#155dfc] via-[#155dfc] to-[#155dfc] bg-clip-text text-transparent">
                accountable execution.
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-[700px] text-[15px] leading-[1.85] text-[#626a80] sm:text-[16px] md:text-[17px]">
              Qrbuddy creates a common operating model for turning requests,
              tasks, processes and exceptions into visible, accountable and
              measurable execution.
            </p>
          </div>

          {/* WORKFLOW VISUAL */}
          <div className="relative">
            {/* CONNECTING LINE - DESKTOP */}
            <div className="pointer-events-none absolute left-[10%] right-[10%] top-[38px] hidden h-px bg-gradient-to-r from-[#d9ccff] via-[#155dfc] to-[#d9ccff] lg:block">
              <div className="qrb-workflow-pulse absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#155dfc] to-transparent" />
            </div>

            {/* WORKFLOW CARDS */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {[
                {
                  n: "01",
                  t: "Request",
                  d: "Capture every service need, task, request or operational exception.",
                  detail: "One clear entry point",
                  icon: Headphones,
                  accent: "from-blue-500 to-indigo-500",
                  iconBg: "bg-blue-50",
                  iconColor: "text-blue-600",
                },
                {
                  n: "02",
                  t: "Assign",
                  d: "Route work to the right owner with clear responsibility and TAT/SLA.",
                  detail: "Ownership & accountability",
                  icon: Users,
                  accent: "from-violet-500 to-purple-500",
                  iconBg: "bg-violet-50",
                  iconColor: "text-violet-600",
                },
                {
                  n: "03",
                  t: "Execute",
                  d: "Guide teams through structured workflows and SOP-driven processes.",
                  detail: "Structured execution",
                  icon: ClipboardCheck,
                  accent: "from-indigo-500 to-blue-500",
                  iconBg: "bg-indigo-50",
                  iconColor: "text-indigo-600",
                },
                {
                  n: "04",
                  t: "Verify",
                  d: "Capture evidence, checks, approvals and completion validation.",
                  detail: "Evidence & validation",
                  icon: ShieldCheck,
                  accent: "from-emerald-500 to-teal-500",
                  iconBg: "bg-emerald-50",
                  iconColor: "text-emerald-600",
                },
                {
                  n: "05",
                  t: "Improve",
                  d: "Analyse trends, recurring issues and operational gaps to improve performance.",
                  detail: "Continuous improvement",
                  icon: TrendingUp,
                  accent: "from-amber-500 to-orange-500",
                  iconBg: "bg-amber-50",
                  iconColor: "text-amber-600",
                },
              ].map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.n}
                    className="qrb-workflow-card group relative rounded-[23px] border border-[#e8e3f1] bg-white/90 p-5 shadow-[0_8px_35px_rgba(40,30,80,0.035)] backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-[#cfc0ff] hover:shadow-[0_24px_55px_rgba(91,62,185,0.12)] sm:p-6"
                    style={{ animationDelay: `${index * 120}ms` }}
                  >
                    {/* TOP ACCENT */}
                    <div
                      className={`absolute inset-x-6 top-0 h-[3px] rounded-b-full bg-gradient-to-r ${item.accent} opacity-40 transition-all duration-500 group-hover:inset-x-0 group-hover:opacity-100`}
                    />

                    {/* NUMBER + CONNECTOR */}
                    <div className="relative z-10 mb-7 flex items-center justify-between">
                      <span className="text-[11px] font-black tracking-[0.12em] text-[#a99bcf] transition-colors duration-300 group-hover:text-[#155dfc]">
                        STEP {item.n}
                      </span>

                      <div className="relative grid h-[48px] w-[48px] place-items-center rounded-[15px] border border-[#e8e1ff] bg-gradient-to-br from-[#f7f4ff] to-[#eeebff] text-[#155dfc] shadow-[0_5px_15px_rgba(104,69,233,0.06)] transition-all duration-500 group-hover:scale-110 group-hover:rotate-[-5deg] group-hover:shadow-[0_12px_25px_rgba(104,69,233,0.16)]">
                        <Icon size={21} strokeWidth={1.8} />
                      </div>
                    </div>

                    {/* CARD CONTENT */}
                    <h3 className="mb-3 text-[21px] font-extrabold tracking-[-0.04em] text-[#17152b] transition-colors duration-300 group-hover:text-[#155dfc]">
                      {item.t}
                    </h3>

                    <p className="min-h-[90px] text-[13px] leading-[1.8] text-[#697087]">
                      {item.d}
                    </p>

                    {/* CARD FOOTER */}
                    <div className="mt-6 border-t border-[#efedf5] pt-4">
                      <div className="flex items-center gap-2">
                        <span
                          className={`h-1.5 w-1.5 rounded-full bg-gradient-to-r ${item.accent}`}
                        />
                        <span className="text-[9px] font-bold uppercase tracking-[0.08em] text-[#8b83a0]">
                          {item.detail}
                        </span>
                      </div>
                    </div>

                    {/* BOTTOM HOVER ACCENT */}
                    <div className="absolute inset-x-5 bottom-0 h-[2px] scale-x-0 rounded-full bg-gradient-to-r from-[#155dfc] to-[#b9a7ff] transition-transform duration-500 group-hover:scale-x-100" />
                  </div>
                );
              })}
            </div>
          </div>

          {/* BOTTOM VALUE STRIP */}
          <div className="mt-12 overflow-hidden rounded-[24px] border border-[#e4dcff] bg-gradient-to-r from-[#f7f4ff] via-white to-[#f4f1ff] p-6 shadow-[0_10px_35px_rgba(91,62,185,0.045)] sm:p-8">
            <div className="flex flex-col items-center justify-between gap-6 lg:flex-row">
              <div className="flex items-center gap-4">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-[15px] bg-gradient-to-br from-[#155dfc] to-[#155dfc] text-white shadow-[0_8px_20px_rgba(103,65,239,0.24)]">
                  <Activity size={22} />
                </div>

                <div>
                  <h3 className="text-[15px] font-extrabold tracking-tight text-[#17152b] sm:text-[17px]">
                    Every action has an owner. Every outcome has visibility.
                  </h3>

                  <p className="mt-1 text-[11px] leading-5 text-[#697087] sm:text-[12px]">
                    A connected approach to managing work from initiation to
                    completion.
                  </p>
                </div>
              </div>

              <Link
                href="#modules"
                className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#155dfc] to-[#155dfc] px-7 py-4 text-[12px] font-extrabold text-white shadow-[0_8px_22px_rgba(103,65,239,0.20)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_13px_30px_rgba(103,65,239,0.30)] sm:w-auto"
              >
                Explore Qrbuddy
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* MODULES */}

      <section
        className="relative isolate overflow-hidden bg-[#faf9ff] py-20 md:py-28"
        id="modules"
      >
        {/* BACKGROUND ATMOSPHERE */}
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute -left-48 top-10 h-[500px] w-[500px] rounded-full bg-[#155dfc]/[0.055] blur-[120px]" />
          <div className="absolute -right-48 bottom-0 h-[550px] w-[550px] rounded-full bg-[#b9a7ff]/[0.10] blur-[130px]" />

          <div
            className="absolute inset-0 opacity-[0.16]"
            style={{
              backgroundImage:
                "radial-gradient(#b7a7e8 0.7px, transparent 0.7px)",
              backgroundSize: "25px 25px",
              maskImage: "linear-gradient(to bottom, black, transparent 75%)",
            }}
          />
        </div>

        <div className="mx-auto w-[calc(100%-28px)] max-w-[1280px] md:w-[calc(100%-40px)]">
          {/* SECTION HEADER */}
          <div className="mb-14 max-w-[980px] md:mb-10">
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#e4dcff] bg-white/85 px-4 py-2.5 shadow-[0_4px_15px_rgba(91,62,185,0.05)] backdrop-blur">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#155dfc] opacity-40" />
                <span className="relative h-2 w-2 rounded-full bg-[#155dfc]" />
              </span>

              <span className="text-[10px] font-extrabold uppercase tracking-[0.17em] text-[#155dfc] sm:text-[11px]">
                One platform. Nine capabilities.
              </span>
            </div>

            <h2 className="text-[clamp(34px,5vw,60px)] font-extrabold leading-[1.08] tracking-[-0.055em] text-[#17152b]">
              Everything teams need to execute.
              <br className="hidden md:block" />
              <span className="bg-gradient-to-r from-[#155dfc] via-[#155dfc] to-[#155dfc] bg-clip-text text-transparent">
                Everything leadership needs to see.
              </span>
            </h2>

            <p className="mt-6 max-w-[740px] text-[15px] leading-[1.85] text-[#626a80] sm:text-[16px] md:text-[17px]">
              A connected suite of operational capabilities designed to bring
              requests, people, processes, assets and accountability together in
              one intelligent platform.
            </p>
          </div>

          {/* PLATFORM FOUNDATION */}
          <div className="mb-8 flex flex-col items-center justify-between gap-4 rounded-[20px] border border-[#e7e0f6] bg-white/75 px-5 py-5 shadow-[0_8px_30px_rgba(40,30,80,0.035)] backdrop-blur-sm sm:flex-row sm:px-7">
            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#f0ebff] text-[#155dfc]">
                <Layers size={20} />
              </div>

              <div>
                <h3 className="text-[13px] font-extrabold text-[#17152b] sm:text-[14px]">
                  One connected operational foundation
                </h3>
                <p className="mt-1 text-[11px] text-[#7a8195] sm:text-[12px]">
                  Shared intelligence across every module.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 sm:justify-end sm:gap-x-5">
              {[
                "Ownership",
                "Workflow",
                "SLA / TAT",
                "Evidence",
                "Analytics",
              ].map((item) => (
                <span
                  key={item}
                  className="flex items-center gap-1.5 text-[10px] font-bold text-[#155dfc] sm:text-[11px]"
                >
                  <CheckCircle2 size={13} />
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* MODULE GRID */}
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {modules.map((m, index) => (
              <div
                key={m.slug}
                className="qrb-module-reveal group relative"
                style={{
                  animationDelay: `${index * 90}ms`,
                }}
              >
                {/* Outer hover glow */}
                <div className="pointer-events-none absolute -inset-2 rounded-[28px] bg-gradient-to-br from-[#155dfc]/0 via-[#155dfc]/0 to-[#b9a7ff]/0 opacity-0 blur-xl transition-all duration-500 group-hover:from-[#7652ff]/10 group-hover:via-[#155dfc]/[0.07] group-hover:to-[#b9a7ff]/10 group-hover:opacity-100" />

                {/* Existing module card */}
                <div className="relative h-full overflow-hidden rounded-[23px] border border-[#e8e3f1] bg-white shadow-[0_8px_35px_rgba(40,30,80,0.035)] transition-all duration-500 group-hover:-translate-y-2 group-hover:border-[#cfc0ff] group-hover:shadow-[0_24px_55px_rgba(91,62,185,0.12)]">
                  {/* Top accent */}
                  <div className="absolute inset-x-7 top-0 z-10 h-[3px] rounded-b-full bg-gradient-to-r from-[#155dfc] via-[#155dfc] to-[#155dfc] opacity-0 transition-all duration-500 group-hover:opacity-100" />

                  <ModuleCard module={m} />
                </div>
              </div>
            ))}
          </div>

          {/* BOTTOM PLATFORM STATEMENT */}
          <div className="relative mt-14 overflow-hidden rounded-[26px] border border-[#e4dcff] bg-gradient-to-r from-[#f4efff] via-white to-[#f4f0ff] p-7 shadow-[0_12px_40px_rgba(91,62,185,0.055)] sm:p-9">
            {/* Decorative glow */}
            <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-[#155dfc]/[0.12] blur-[80px]" />

            <div className="relative flex flex-col items-center justify-between gap-6 lg:flex-row">
              <div className="flex max-w-[680px] items-center gap-4">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-[15px] bg-gradient-to-br from-[#155dfc] to-[#155dfc] text-white shadow-[0_8px_20px_rgba(103,65,239,0.24)]">
                  <Boxes size={22} />
                </div>

                <div>
                  <h3 className="text-[16px] font-extrabold tracking-[-0.025em] text-[#17152b] sm:text-[19px]">
                    More than individual tools. One connected platform.
                  </h3>

                  <p className="mt-1.5 text-[12px] leading-[1.7] text-[#697087] sm:text-[13px]">
                    Every capability works together to create visibility,
                    accountability and control across your organisation.
                  </p>
                </div>
              </div>

              <Link
                href="/contact"
                className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#155dfc] to-[#155dfc] px-7 py-4 text-[12px] font-extrabold text-white shadow-[0_8px_22px_rgba(103,65,239,0.22)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_14px_32px_rgba(103,65,239,0.32)] sm:w-auto"
              >
                See Qrbuddy in action
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* INDUSTRIES */}

      <section id="industries" className="bg-[#f7fafc] py-[72px] md:py-[100px]">
        <div className="mx-auto w-[calc(100%-28px)] max-w-[1280px] md:w-[calc(100%-40px)]">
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
                className="group relative overflow-hidden rounded-[22px] border border-[#dce6ee] bg-white p-[26px] shadow-[0_8px_30px_rgba(16,45,70,0.045)] transition-all duration-300 hover:-translate-y-1 hover:border-[#bcd3ea] hover:shadow-[0_18px_45px_rgba(16,45,70,0.10)]"
              >
                <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#f3f8ff] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                <div className="relative">
                  <div className="flex items-start justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#dcecff] bg-[#f4f8ff] text-[19px] font-bold text-[#155eef] transition-all duration-300 group-hover:bg-[#155eef] group-hover:text-white">
                      {industry.icon}
                    </div>

                    <span className="text-[11px] font-bold tracking-[0.08em] text-[#a0afbd]">
                      {industry.number}
                    </span>
                  </div>

                  <div className="mt-7">
                    <h3 className="text-[20px] font-extrabold leading-tight tracking-[-0.025em] text-[#0b1b2b]">
                      {industry.title}
                    </h3>

                    <p className="mt-3 min-h-[72px] text-[14px] leading-[1.7] text-[#607083]">
                      {industry.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#edf2f6] pt-5">
                    <span className="text-[12px] font-bold text-[#607083] transition-colors duration-300 group-hover:text-[#155eef]">
                      Explore solution
                    </span>

                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#dce6ee] text-[#155eef] transition-all duration-300 group-hover:border-[#155eef] group-hover:bg-[#155eef] group-hover:text-white">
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

          <div className="mt-10 flex flex-col items-center justify-between gap-5 rounded-[20px] border border-[#dce6ee] bg-white px-6 py-5 shadow-[0_6px_25px_rgba(16,45,70,0.04)] sm:flex-row sm:px-7">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#eef5ff] text-[#155eef]">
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
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#155eef] px-4 py-2.5 text-[12px] font-bold text-white shadow-[0_7px_20px_rgba(21,94,239,0.20)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0f52d6]"
            >
              Talk to our team
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      
{/* USE CASES */}

<section
  className="relative isolate overflow-hidden bg-[#faf9ff] py-20 md:py-28"
  id="use-cases"
>
  {/* BACKGROUND ATMOSPHERE */}
  <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
    <div className="absolute -left-48 top-10 h-[500px] w-[500px] rounded-full bg-[#155dfc]/[0.055] blur-[120px]" />
    <div className="absolute -right-48 bottom-0 h-[550px] w-[550px] rounded-full bg-[#b9a7ff]/[0.10] blur-[130px]" />

    <div
      className="absolute inset-0 opacity-[0.15]"
      style={{
        backgroundImage:
          "radial-gradient(#b7a7e8 0.7px, transparent 0.7px)",
        backgroundSize: "25px 25px",
        maskImage:
          "linear-gradient(to bottom, black, transparent 75%)",
      }}
    />
  </div>

  <div className="mx-auto w-[calc(100%-28px)] max-w-[1280px] md:w-[calc(100%-40px)]">

    {/* SECTION HEADER */}
    <div className="mb-14 max-w-[900px] md:mb-16">

      <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#e4dcff] bg-white/85 px-4 py-2.5 shadow-[0_4px_15px_rgba(91,62,185,0.05)] backdrop-blur">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#155dfc] opacity-40" />
          <span className="relative h-2 w-2 rounded-full bg-[#155dfc]" />
        </span>

        <span className="text-[10px] font-extrabold uppercase tracking-[0.17em] text-[#155dfc] sm:text-[11px]">
          Built around real operational challenges
        </span>
      </div>

      <h2 className="text-[clamp(34px,5vw,60px)] font-extrabold leading-[1.08] tracking-[-0.055em] text-[#17152b]">
        One platform.
        <br className="hidden sm:block" />
        <span className="bg-gradient-to-r from-[#155dfc] via-[#155dfc] to-[#155dfc] bg-clip-text text-transparent">
          Countless ways to improve operations.
        </span>
      </h2>

      <p className="mt-6 max-w-[760px] text-[15px] leading-[1.85] text-[#626a80] sm:text-[16px] md:text-[17px]">
        From service request management and workflow automation to
        SOP execution, asset tracking, audits and compliance,
        Qrbuddy helps organisations streamline daily operations,
        connect teams and improve operational accountability.
      </p>
    </div>

    {/* USE CASE GRID */}
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">

      {useCases.map((u, index) => (
        <Link
          key={u.slug}
          href={`/use-cases/${u.slug}`}
          aria-label={`Explore ${u.title} use case and operational solutions`}
          className="qrb-usecase-card group relative flex min-h-[260px] flex-col overflow-hidden rounded-[23px] border border-[#e8e3f1] bg-white/90 p-6 shadow-[0_8px_35px_rgba(40,30,80,0.035)] backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-[#cfc0ff] hover:shadow-[0_24px_55px_rgba(91,62,185,0.12)] sm:p-7"
          style={{
            animationDelay: `${index * 90}ms`,
          }}
        >

          {/* HOVER BACKGROUND GLOW */}
          <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#155dfc]/[0.045] blur-[50px] transition-all duration-500 group-hover:bg-[#155dfc]/[0.13]" />

          {/* TOP ROW */}
          <div className="relative mb-6 flex items-center justify-between">

            <div className="grid h-[52px] w-[52px] place-items-center rounded-[16px] border border-[#e8e1ff] bg-gradient-to-br from-[#f5f1ff] to-[#eeebff] text-[#155dfc] shadow-[0_5px_15px_rgba(104,69,233,0.07)] transition-all duration-500 group-hover:scale-110 group-hover:rotate-[-5deg] group-hover:shadow-[0_12px_25px_rgba(104,69,233,0.16)]">
              <Activity size={23} strokeWidth={1.8} />
            </div>

            <span className="text-[10px] font-black tracking-[0.12em] text-[#b3a8cc] transition-colors duration-300 group-hover:text-[#155dfc]">
              0{index + 1}
            </span>
          </div>

          {/* CONTENT */}
          <div className="relative flex flex-1 flex-col">

            <h3 className="mb-3 text-[20px] font-extrabold tracking-[-0.04em] text-[#17152b] transition-colors duration-300 group-hover:text-[#155dfc] sm:text-[22px]">
              {u.title}
            </h3>

            <p className="text-[13px] leading-[1.85] text-[#697087] sm:text-[14px]">
              {u.description}
            </p>

            {/* LINK */}
            <div className="mt-auto flex items-center justify-between border-t border-[#efedf5] pt-5 mt-6">

              <span className="inline-flex items-center gap-2 text-[12px] font-extrabold text-[#155dfc]">
                Explore use case
                <ArrowRight
                  size={15}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </span>

              <span className="grid h-8 w-8 place-items-center rounded-full border border-[#e9e2ff] bg-[#f7f4ff] text-[#155dfc] transition-all duration-300 group-hover:border-[#155dfc] group-hover:bg-[#155dfc] group-hover:text-white">
                <ArrowUpRight size={15} />
              </span>

            </div>
          </div>

          {/* BOTTOM ACCENT */}
          <div className="absolute inset-x-7 bottom-0 h-[3px] scale-x-0 rounded-full bg-gradient-to-r from-[#155dfc] via-[#155dfc] to-[#155dfc] transition-transform duration-500 group-hover:scale-x-100" />

        </Link>
      ))}

    </div>

    {/* SEO SUPPORTING CONTENT */}
    <div className="mt-14 grid gap-6 rounded-[25px] border border-[#e4dcff] bg-gradient-to-br from-white via-[#faf8ff] to-[#f2edff] p-7 shadow-[0_12px_40px_rgba(91,62,185,0.045)] sm:p-9 lg:grid-cols-[1fr_auto] lg:items-center">

      <div className="max-w-[780px]">

        <span className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#155dfc]">
          Connected operations. Measurable outcomes.
        </span>

        <h3 className="mt-3 text-[22px] font-extrabold leading-tight tracking-[-0.04em] text-[#17152b] sm:text-[27px]">
          Bring your people, processes and operational workflows together.
        </h3>

        <p className="mt-3 text-[13px] leading-[1.85] text-[#697087] sm:text-[14px]">
          Qrbuddy provides a unified operations management platform
          that helps teams coordinate work, manage service requests,
          standardise business processes, monitor assets, track
          compliance and gain real-time visibility into execution.
          Whether you manage one location or multiple facilities,
          create a more consistent and accountable way of working.
        </p>

      </div>

      <Link
        href="/contact"
        className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#155dfc] to-[#155dfc] px-7 py-4 text-[12px] font-extrabold text-white shadow-[0_8px_22px_rgba(103,65,239,0.22)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_14px_32px_rgba(103,65,239,0.32)] sm:w-auto"
      >
        Talk to our team
        <ArrowRight size={16} />
      </Link>

    </div>

  </div>
</section>


      {/* WHY QRBUDDY */}

      <section className="py-[68px] md:py-[92px]">
        <div className="mx-auto grid w-[calc(100%-28px)] max-w-[1280px] items-center gap-10 md:w-[calc(100%-40px)] lg:grid-cols-2 lg:gap-[50px]">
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
                  className="rounded-[20px] border border-[#dce6ee] bg-white p-[18px] shadow-[0_8px_30px_rgba(16,45,70,0.05)]"
                  key={a}
                >
                  <b>{a}</b>
                  <div className="mt-1 text-[13px] text-[#607083]">{b}</div>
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

            <p className="mt-4 text-[17px] text-[#607083]">
              Qrbuddy turns operational work into structured workflows where
              ownership, timelines, execution and outcomes are visible.
            </p>

            <Link
              href="#modules"
              className="mt-4 inline-flex items-center justify-center gap-2 rounded-xl bg-[#155eef] px-[18px] py-[13px] text-md font-bold text-white shadow-[0_8px_22px_rgba(21,94,239,0.22)] transition hover:-translate-y-px"
            >
              See how the platform works
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}

      <CTA />
    </>
  );
}
