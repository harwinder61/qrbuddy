
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Activity,
  AlertCircle,
  ArrowDownUp,
  BarChart3,
  BellRing,
  Building2,
  Check,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  Clock3,
  Headphones,
  Layers3,
  LifeBuoy,
  ListChecks,
  MessageSquare,
  Network,
  Package,
  RefreshCw,
  Settings2,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
  Workflow,
  Zap,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Service Operations Management Software | Qrbuddy",
  description:
    "Streamline service operations with Qrbuddy. Manage service requests, helpdesk workflows, SLA tracking, team assignments and operational performance in one connected platform.",
  keywords: [
    "service operations management software",
    "service request management",
    "service workflow management",
    "helpdesk management software",
    "SLA management software",
    "service delivery management",
    "operations management platform",
    "service request tracking",
    "workflow automation software",
    "operational efficiency software",
  ],
  alternates: {
    canonical: "https://resources.qrbuddy.in/service-operations",
  },
  openGraph: {
    title: "Service Operations Management | Qrbuddy",
    description:
      "Connect service requests, teams, workflows and performance with one intelligent service operations platform.",
    url: "https://resources.qrbuddy.in/service-operations",
    siteName: "Qrbuddy",
    type: "website",
  },
};

const capabilities = [
  {
    icon: MessageSquare,
    number: "01",
    title: "Centralised Service Requests",
    description:
      "Capture service requests, complaints and operational issues through a structured system. Keep every request visible, traceable and connected to the right workflow.",
    tags: ["Request capture", "Centralised visibility"],
  },
  {
    icon: Users,
    number: "02",
    title: "Smart Task Assignment",
    description:
      "Route requests to the appropriate departments, teams or individuals. Establish clear ownership and reduce the time spent chasing updates.",
    tags: ["Team ownership", "Task allocation"],
  },
  {
    icon: Clock3,
    number: "03",
    title: "SLA & TAT Monitoring",
    description:
      "Define expected turnaround times, monitor service commitments and identify delayed requests before they affect operational performance.",
    tags: ["SLA tracking", "TAT monitoring"],
  },
  {
    icon: Workflow,
    number: "04",
    title: "Structured Workflows",
    description:
      "Standardise how service activities move from request to resolution with defined stages, responsibilities, checks and escalation paths.",
    tags: ["Process standardisation", "Escalations"],
  },
  {
    icon: ClipboardCheck,
    number: "05",
    title: "Execution & Verification",
    description:
      "Track work progress, capture completion evidence and support supervisor verification to make service execution more accountable.",
    tags: ["Execution tracking", "Verification"],
  },
  {
    icon: BarChart3,
    number: "06",
    title: "Operational Insights",
    description:
      "Understand request volumes, resolution patterns, recurring issues and team performance through centralised operational visibility.",
    tags: ["Performance visibility", "Trend analysis"],
  },
];

const workflowSteps = [
  {
    icon: MessageSquare,
    step: "01",
    title: "Request",
    description: "Capture a service need, complaint or operational issue.",
  },
  {
    icon: Users,
    step: "02",
    title: "Assign",
    description: "Allocate ownership to the right person or department.",
  },
  {
    icon: Zap,
    step: "03",
    title: "Execute",
    description: "Complete the work through structured workflows.",
  },
  {
    icon: ShieldCheck,
    step: "04",
    title: "Verify",
    description: "Validate completion and maintain execution records.",
  },
  {
    icon: BarChart3,
    step: "05",
    title: "Improve",
    description: "Review performance and identify opportunities to improve.",
  },
];

const benefits = [
  {
    icon: Eye,
    title: "Greater Operational Visibility",
    description:
      "Get a clearer view of open requests, pending work, ownership and service progress across teams.",
  },
  {
    icon: Target,
    title: "Clear Accountability",
    description:
      "Make responsibilities visible with assigned owners, defined workflows and traceable activity.",
  },
  {
    icon: RefreshCw,
    title: "Consistent Service Delivery",
    description:
      "Reduce fragmented processes and bring greater consistency to recurring service activities.",
  },
  {
    icon: Activity,
    title: "Continuous Improvement",
    description:
      "Use operational information to identify recurring bottlenecks, service gaps and improvement areas.",
  },
];

const useCases = [
  {
    icon: Building2,
    title: "Facilities & Workplace Services",
    description:
      "Coordinate maintenance requests, workplace support, facility issues and internal service activities.",
  },
  {
    icon: Headphones,
    title: "Internal Helpdesk",
    description:
      "Manage employee requests, support tickets, issue resolution and department-level service delivery.",
  },
  {
    icon: Package,
    title: "Asset & Maintenance Support",
    description:
      "Connect service requests with asset-related activities, maintenance follow-ups and execution records.",
  },
  {
    icon: Network,
    title: "Multi-location Operations",
    description:
      "Bring distributed teams, locations and service activities into a more connected operating structure.",
  },
];

const faqs = [
  {
    question: "What is service operations management?",
    answer:
      "Service operations management is the structured coordination of service requests, people, processes and resources to ensure that operational activities are assigned, completed and monitored effectively.",
  },
  {
    question: "How does Qrbuddy help manage service operations?",
    answer:
      "Qrbuddy connects service requests, task assignments, workflows, SLA and TAT monitoring, execution verification and operational visibility through one connected platform.",
  },
  {
    question: "Can Qrbuddy manage service requests across departments?",
    answer:
      "Qrbuddy is designed to help organisations coordinate service activities across departments and teams, with clearer ownership, structured workflows and centralised tracking.",
  },
  {
    question: "Can service teams track SLA and turnaround time?",
    answer:
      "Qrbuddy supports SLA and turnaround-time monitoring so organisations can track service commitments, identify delays and improve follow-up.",
  },
  {
    question: "Is Qrbuddy suitable for multi-location organisations?",
    answer:
      "Qrbuddy is designed for organisations that need to connect operational workflows across teams and locations. Its modules support a more consistent and visible approach to service execution.",
  },
  {
    question: "Is Qrbuddy only a helpdesk management tool?",
    answer:
      "No. Qrbuddy connects helpdesk management with wider operational workflows, including checklists, assets, audits, feedback and compliance. It is designed as a broader operational management platform.",
  },
];

function Eye(props: React.ComponentProps<typeof Activity>) {
  return <Activity {...props} />;
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#155dfc]/15 bg-[#155dfc]/[0.06] px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#155dfc]">
      <span className="h-1.5 w-1.5 rounded-full bg-[#155dfc]" />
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
  title: string;
  description: string;
}) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <SectionLabel>{eyebrow}</SectionLabel>
      <h2 className="text-3xl font-semibold tracking-[-0.045em] text-[#11172D] sm:text-4xl lg:text-[48px] lg:leading-[1.12]">
        {title}
      </h2>
      <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-500 sm:text-lg">
        {description}
      </p>
    </div>
  );
}

function DashboardPreview() {
  return (
    <div className="relative mx-auto w-full max-w-[590px]">
      <div className="absolute -inset-8 rounded-full bg-[#766CFF]/15 blur-[80px]" />

      <div className="relative overflow-hidden rounded-[26px] border border-white/70 bg-white p-3 shadow-[0_35px_100px_-35px_rgba(38,39,100,0.38)] sm:p-5">
        <div className="flex items-center justify-between border-b border-slate-100 px-2 pb-4">
          <div>
            <p className="text-sm font-semibold text-[#11172D]">
              Service Operations
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Operational overview
            </p>
          </div>
          <div className="flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5 text-[11px] font-semibold text-emerald-700">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Live overview
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 py-4 sm:gap-3">
          {[
            { label: "Open requests", value: "128", color: "text-[#635BFF]" },
            { label: "In progress", value: "46", color: "text-amber-600" },
            { label: "Resolved", value: "312", color: "text-emerald-600" },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-slate-100 bg-slate-50/70 p-3 sm:p-4"
            >
              <p className="text-[10px] leading-4 text-slate-400 sm:text-xs">
                {item.label}
              </p>
              <p className={`mt-2 text-2xl font-semibold ${item.color}`}>
                {item.value}
              </p>
              <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-slate-200">
                <div
                  className="h-full rounded-full bg-current opacity-50"
                  style={{ width: "68%" }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-2xl border border-slate-100 p-4">
          <div className="mb-4 flex items-center justify-between">
            <p className="text-xs font-semibold text-[#11172D]">
              Recent service activity
            </p>
            <span className="text-[10px] text-[#635BFF]">View all</span>
          </div>

          {[
            {
              title: "Maintenance request",
              department: "Facilities",
              status: "In progress",
              color: "bg-amber-50 text-amber-700",
              icon: Settings2,
            },
            {
              title: "Internal support request",
              department: "IT Support",
              status: "Assigned",
              color: "bg-blue-50 text-blue-700",
              icon: Headphones,
            },
            {
              title: "Service inspection",
              department: "Operations",
              status: "Completed",
              color: "bg-emerald-50 text-emerald-700",
              icon: ClipboardCheck,
            },
          ].map((item) => (
            <div
              key={item.title}
              className="flex items-center justify-between gap-3 border-t border-slate-100 py-3 first:border-0"
            >
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#635BFF]/[0.08] text-[#635BFF]">
                  <item.icon size={16} />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold text-slate-700">
                    {item.title}
                  </p>
                  <p className="mt-1 text-[10px] text-slate-400">
                    {item.department}
                  </p>
                </div>
              </div>
              <span
                className={`shrink-0 rounded-full px-2.5 py-1 text-[9px] font-semibold ${item.color}`}
              >
                {item.status}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-3 flex items-center gap-3 rounded-2xl bg-[#11172D] p-4 text-white">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#A9A3FF]">
            <Activity size={19} />
          </div>
          <div>
            <p className="text-xs font-semibold">Operational visibility</p>
            <p className="mt-1 text-[10px] text-white/55">
              Requests, teams and workflows in one view
            </p>
          </div>
          <ArrowUpRight className="ml-auto text-white/70" size={17} />
        </div>
      </div>

      <div className="absolute -right-3 top-16 hidden rounded-2xl border border-white/80 bg-white p-3 shadow-xl sm:block sm:-right-10">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
            <CheckCircle2 size={17} />
          </div>
          <div>
            <p className="text-[11px] font-semibold text-slate-800">
              Workflow tracked
            </p>
            <p className="text-[10px] text-slate-400">
              Execution visibility
            </p>
          </div>
        </div>
      </div>

      <div className="absolute -bottom-5 -left-4 hidden rounded-2xl border border-white/80 bg-white p-3 shadow-xl sm:block sm:-left-10">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
            <Clock3 size={17} />
          </div>
          <div>
            <p className="text-[11px] font-semibold text-slate-800">
              SLA monitoring
            </p>
            <p className="text-[10px] text-slate-400">
              Track service commitments
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ServiceOperationsPage() {
  return (
    <main className="overflow-hidden bg-white text-[#11172D]">
      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-[#F7F8FF]">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -left-40 top-0 h-[500px] w-[500px] rounded-full bg-[#155dfc]/10 blur-[100px]" />
          <div className="absolute -right-40 bottom-0 h-[500px] w-[500px] rounded-full bg-[#3D8BFF]/10 blur-[110px]" />
          <div
            className="absolute inset-0 opacity-[0.35]"
            style={{
              backgroundImage:
                "radial-gradient(#8C91B7 0.7px, transparent 0.7px)",
              backgroundSize: "25px 25px",
            }}
          />
        </div>

        <div className="mx-auto grid max-w-[1280px] items-center gap-16 pb-24 pt-20 lg:grid-cols-[1.02fr_0.98fr] lg:gap-12 lg:pb-32 lg:pt-28">
          <div className="relative z-10">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#155dfc]/15 bg-white/80 px-4 py-2 text-xs font-semibold tracking-wide text-[#155dfc] shadow-sm">
              <Sparkles size={14} />
              QRBUDDY · SERVICE OPERATIONS
            </div>

            <h1 className="max-w-2xl text-[42px] font-semibold leading-[1.08] tracking-[-0.055em] text-[#11172D] sm:text-5xl lg:text-[66px]">
              Bring every service operation into{" "}
              <span className="bg-gradient-to-r from-[#155dfc] via-[#155dfc] to-[#155dfc] bg-clip-text text-transparent">
                one connected workflow.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
              Simplify service operations with a connected platform for
              managing requests, coordinating teams, tracking SLAs and
              monitoring execution. Give every task a clear owner, every
              process a structure and every service activity greater
              visibility.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#155dfc] px-7 py-4 text-sm font-semibold text-white shadow-[0_12px_30px_-12px_rgba(99,91,255,0.65)] transition duration-300 hover:-translate-y-1 hover:bg-[#5148E8]"
              >
                Request a Walkthrough
                <ArrowRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
              <Link
                href="/#modules"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white/80 px-7 py-4 text-sm font-semibold text-[#252B42] transition hover:border-[#635BFF]/40 hover:text-[#635BFF]"
              >
                Explore Qrbuddy
                <ArrowUpRight size={16} />
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-slate-200/80 pt-7 text-xs font-medium text-slate-500">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-[#155dfc]" />
                Centralised request tracking
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-[#155dfc]" />
                Clear team ownership
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-[#155dfc]" />
                SLA visibility
              </span>
            </div>
          </div>

          <div className="relative px-2 py-5 sm:px-7 lg:px-0">
            <DashboardPreview />
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="relative px-5 py-24 sm:px-8 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionLabel>THE SERVICE OPERATIONS CHALLENGE</SectionLabel>
            <h2 className="max-w-xl text-3xl font-semibold leading-tight tracking-[-0.045em] sm:text-4xl lg:text-[46px]">
              Service delivery becomes difficult when work is{" "}
              <span className="text-[#155dfc]">fragmented.</span>
            </h2>
          </div>
          <div>
            <p className="text-base leading-8 text-slate-500 sm:text-lg">
              As organisations grow, service requests, internal support,
              maintenance activities and operational responsibilities often
              become spread across disconnected channels and manual
              follow-ups.
            </p>
            <p className="mt-5 text-base leading-8 text-slate-500">
              Without a shared system for ownership, progress and
              accountability, teams struggle to maintain visibility.
              Managers spend more time chasing updates than improving
              service delivery.
            </p>
          </div>
        </div>

        <div className="mx-auto mt-16 grid max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: AlertCircle,
              title: "Scattered Requests",
              text: "Service issues arrive through disconnected channels.",
            },
            {
              icon: Users,
              title: "Unclear Ownership",
              text: "Tasks move between people without clear accountability.",
            },
            {
              icon: Clock3,
              title: "Delayed Follow-ups",
              text: "Teams struggle to monitor turnaround times and delays.",
            },
            {
              icon: BarChart3,
              title: "Limited Visibility",
              text: "Management lacks a consolidated view of execution.",
            },
          ].map((item, i) => (
            <div
              key={item.title}
              className="group rounded-[24px] border border-slate-100 bg-white p-7 transition duration-300 hover:-translate-y-2 hover:border-[#635BFF]/20 hover:shadow-[0_20px_60px_-30px_rgba(64,68,140,0.25)]"
            >
              <div className="mb-7 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#155dfc]/[0.08] text-[#155dfc] transition group-hover:bg-[#635BFF] group-hover:text-white">
                <item.icon size={21} />
              </div>
              <p className="mb-3 text-xs font-semibold tracking-widest text-[#155dfc]">
                0{i + 1}
              </p>
              <h3 className="text-lg font-semibold text-[#11172D]">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-500">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* SOLUTION */}
      <section className="relative overflow-hidden bg-[#F7F8FF] px-5 py-24 sm:px-8 lg:py-32">
        <div className="absolute -right-48 top-0 h-[500px] w-[500px] rounded-full bg-[#155dfc]/10 blur-[100px]" />
        <div className="relative mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="THE QRBUDDY APPROACH"
            title="A smarter way to manage service operations."
            description="Qrbuddy brings service requests, people, workflows and operational visibility together, helping organisations move from disconnected activities to structured, accountable execution."
          />

          <div className="mt-16 grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
            <div className="relative flex flex-col justify-between overflow-hidden rounded-[30px] bg-[#11172D] p-8 text-white sm:p-10">
              <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#155dfc]/30 blur-[70px]" />
              <div className="relative">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/10 text-[#B9B3FF]">
                  <Layers3 size={25} />
                </div>
                <p className="mt-8 text-xs font-semibold tracking-[0.2em] text-[#eef3fe]">
                  ONE CONNECTED PLATFORM
                </p>
                <h3 className="mt-4 max-w-sm text-3xl font-semibold leading-tight tracking-[-0.04em]">
                  From service requests to measurable execution.
                </h3>
                <p className="mt-5 max-w-md text-sm leading-7 text-white/60">
                  Connect the people responsible for work with the processes
                  that guide it and the information needed to monitor it.
                </p>
              </div>
              <Link
                href="/"
                className="relative mt-12 inline-flex items-center gap-2 text-sm font-semibold text-white transition hover:text-[#B9B3FF]"
              >
                Discover the Qrbuddy platform <ArrowUpRight size={17} />
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {capabilities.map((item) => (
                <div
                  key={item.number}
                  className="group rounded-[25px] border border-white bg-white p-6 shadow-[0_10px_40px_-30px_rgba(30,40,100,0.25)] transition duration-300 hover:-translate-y-1 hover:border-[#155dfc]/25 hover:shadow-xl sm:p-7"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#155dfc]/[0.08] text-[#155dfc] transition group-hover:bg-[#155dfc] group-hover:text-white">
                      <item.icon size={20} />
                    </div>
                    <span className="text-xs font-semibold text-slate-300">
                      {item.number}
                    </span>
                  </div>
                  <h3 className="mt-6 text-lg font-semibold tracking-tight text-[#11172D]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-500">
                    {item.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-[#F4F4FF] px-3 py-1.5 text-[10px] font-medium text-[#155dfc]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WORKFLOW */}
      <section className="px-5 py-24 sm:px-8 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="A CONNECTED SERVICE WORKFLOW"
            title="Every service activity. A clearer path forward."
            description="Create a consistent approach to service request management, from initial reporting and task assignment to completion, verification and continuous improvement."
          />

          <div className="relative mt-20">
            <div className="absolute left-[10%] right-[10%] top-8 hidden h-px bg-gradient-to-r from-[#155dfc]/10 via-[#155dfc]/50 to-[#3489EA]/10 lg:block" />
            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
              {workflowSteps.map((item, index) => (
                <div key={item.step} className="relative text-center">
                  <div className="relative z-10 mx-auto flex h-16 w-16 items-center justify-center rounded-[22px] border border-[#155dfc]/15 bg-white text-[#155dfc] shadow-[0_8px_30px_-12px_rgba(99,91,255,0.35)]">
                    <item.icon size={24} />
                  </div>
                  <p className="mt-7 text-[11px] font-bold tracking-[0.2em] text-[#155dfc]">
                    STEP {item.step}
                  </p>
                  <h3 className="mt-2 text-xl font-semibold text-[#11172D]">
                    {item.title}
                  </h3>
                  <p className="mx-auto mt-3 max-w-[210px] text-sm leading-7 text-slate-500">
                    {item.description}
                  </p>
                  {index !== workflowSteps.length - 1 && (
                    <ArrowRight
                      className="absolute -right-5 top-5 hidden text-[#B9B5F5] lg:block"
                      size={18}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-20 rounded-[28px] border border-[#155dfc]/10 bg-gradient-to-r from-[#F3F1FF] via-[#F8F8FF] to-[#EFF6FF] p-8 text-center sm:p-10">
            <p className="text-sm font-semibold text-[#155dfc]">
              A more structured operating model
            </p>
            <p className="mx-auto mt-3 max-w-2xl text-2xl font-semibold tracking-tight text-[#11172D] sm:text-3xl">
              Move from person-dependent follow-ups to process-driven service
              operations.
            </p>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="bg-[#11172D] px-5 py-24 text-white sm:px-8 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionLabel>WHY IT MATTERS</SectionLabel>
            <h2 className="max-w-lg text-3xl font-semibold leading-tight tracking-[-0.045em] sm:text-4xl lg:text-[48px]">
              Better visibility. Stronger ownership.{" "}
              <span className="text-[#AAA3FF]">Better service delivery.</span>
            </h2>
            <p className="mt-6 max-w-md text-base leading-8 text-white/55">
              Service operations are more effective when teams understand what
              needs to be done, who is responsible and how progress is measured.
            </p>
            <Link
              href="/contact"
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-semibold text-[#11172D] transition hover:-translate-y-1 hover:bg-[#EDEBFF]"
            >
              See Qrbuddy in action <ArrowRight size={17} />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {benefits.map((item, index) => (
              <div
                key={item.title}
                className="rounded-[25px] border border-white/10 bg-white/[0.045] p-7 transition duration-300 hover:border-[#AAA3FF]/40 hover:bg-white/[0.08]"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#AAA3FF]/10 text-[#AAA3FF]">
                  <item.icon size={22} />
                </div>
                <p className="mt-7 text-xs font-semibold tracking-[0.16em] text-[#AAA3FF]">
                  0{index + 1}
                </p>
                <h3 className="mt-3 text-xl font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-white/55">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* USE CASES */}
      <section className="px-5 py-24 sm:px-8 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="SERVICE OPERATIONS USE CASES"
            title="Designed around the way organisations work."
            description="Coordinate a wide range of internal and operational services with structured workflows, clear responsibilities and a shared view of execution."
          />

          <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {useCases.map((item) => (
              <div
                key={item.title}
                className="group relative overflow-hidden rounded-[25px] border border-slate-100 bg-white p-7 transition duration-300 hover:-translate-y-2 hover:border-[#155dfc]/20 hover:shadow-[0_25px_60px_-30px_rgba(56,60,130,0.3)]"
              >
                <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-[#155dfc]/[0.045] transition duration-500 group-hover:scale-150" />
                <div className="relative">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#155dfc]/[0.08] text-[#155dfc] transition group-hover:bg-[#155dfc] group-hover:text-white">
                    <item.icon size={21} />
                  </div>
                  <h3 className="mt-7 text-lg font-semibold leading-snug text-[#11172D]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-500">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/use-cases"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#155dfc] transition hover:gap-3"
            >
              Explore all use cases <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* CONNECTED MODULES */}
      <section className="bg-[#F7F8FF] px-5 py-24 sm:px-8 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <SectionLabel>BEYOND SERVICE REQUESTS</SectionLabel>
            <h2 className="text-3xl font-semibold leading-tight tracking-[-0.045em] sm:text-4xl lg:text-[46px]">
              Service operations connected to the bigger picture.
            </h2>
            <p className="mt-6 text-base leading-8 text-slate-500">
              Service delivery does not operate in isolation. It often
              involves assets, checklists, audits, compliance and feedback.
              Qrbuddy brings these operational capabilities together so
              organisations can manage more than individual service tickets.
            </p>
            <Link
              href="/#modules"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#155dfc] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#155dfc]"
            >
              Explore all modules <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {[
              { icon: LifeBuoy, name: "Helpdesk Management" },
              { icon: Package, name: "Asset Management" },
              { icon: ListChecks, name: "Checklist & SOPs" },
              { icon: ShieldCheck, name: "Compliance Management" },
              { icon: ClipboardCheck, name: "Audit Management" },
              { icon: MessageSquare, name: "Feedback Management" },
            ].map((item) => (
              <div
                key={item.name}
                className="flex min-h-[105px] items-center gap-3 rounded-2xl border border-white bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-md sm:gap-4 sm:p-5"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#155dfc]/[0.08] text-[#155dfc]">
                  <item.icon size={19} />
                </div>
                <p className="text-sm font-semibold leading-5 text-[#20263B]">
                  {item.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-5 py-24 sm:px-8 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <SectionLabel>FREQUENTLY ASKED QUESTIONS</SectionLabel>
            <h2 className="text-3xl font-semibold tracking-[-0.045em] sm:text-4xl">
              Everything you need to know about service operations.
            </h2>
            <p className="mt-5 text-base leading-8 text-slate-500">
              Learn how service operations management works and how Qrbuddy
              helps organisations build more structured service workflows.
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#155dfc]"
            >
              Have another question? Talk to us <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="divide-y divide-slate-200 border-y border-slate-200">
            {faqs.map((faq, index) => (
              <details key={faq.question} className="group py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-base font-semibold text-[#11172D] marker:hidden">
                  <span className="flex items-start gap-4">
                    <span className="pt-0.5 text-xs font-semibold text-[#155dfc]">
                      0{index + 1}
                    </span>
                    {faq.question}
                  </span>
                  <ChevronDown
                    size={19}
                    className="shrink-0 text-slate-400 transition duration-300 group-open:rotate-180 group-open:text-[#155dfc]"
                  />
                </summary>
                <p className="mt-5 max-w-2xl pl-9 text-sm leading-7 text-slate-500">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-5 pb-24 sm:px-8 lg:pb-32">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[32px] bg-[#11172D] px-7 py-16 text-center sm:px-12 sm:py-20">
          <div className="absolute -left-20 -top-32 h-80 w-80 rounded-full bg-[#155dfc]/35 blur-[90px]" />
          <div className="absolute -bottom-40 -right-20 h-96 w-96 rounded-full bg-[#3489EA]/25 blur-[100px]" />
          <div className="absolute inset-0 opacity-[0.12]" style={{
            backgroundImage: "radial-gradient(#ffffff 0.7px, transparent 0.7px)",
            backgroundSize: "22px 22px",
          }} />
          <div className="relative mx-auto max-w-3xl">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-[#646cf2]">
              <Zap size={25} />
            </div>
            <p className="mt-7 text-xs font-semibold tracking-[0.2em] text-[#8b97ff]">
              TAKE CONTROL OF SERVICE OPERATIONS
            </p>
            <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-[-0.045em] text-white sm:text-4xl lg:text-[50px]">
              Make every service request count.
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-white/60 sm:text-lg">
              Discover how Qrbuddy can help your organisation connect service
              workflows, strengthen accountability and gain better visibility
              into day-to-day operations.
            </p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center gap-3 rounded-full bg-white px-8 py-4 text-sm font-semibold text-[#11172D] transition hover:-translate-y-1 hover:bg-[#EDEBFF]"
              >
                Request a Walkthrough
                <ArrowRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
              <Link
                href="/"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-8 py-4 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Explore Qrbuddy <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
