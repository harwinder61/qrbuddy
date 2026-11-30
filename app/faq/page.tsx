import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  HelpCircle,
  MessageCircle,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Find answers about Qrbuddy, Intellisia Technologies' operational management platform for workflows, requests, assets, compliance, feedback, audits and operational excellence.",
  keywords: [
    "Qrbuddy FAQ",
    "Qrbuddy software",
    "operational management software FAQ",
    "workflow management software",
    "business operations software",
    "operations management platform",
    "operational excellence software",
    "workflow automation platform",
  ],
  alternates: {
    canonical: "/faq",
  },
  openGraph: {
    title: "Qrbuddy FAQ | Intellisia Technologies",
    description:
      "Answers to common questions about Qrbuddy, its modules, implementation, industries and operational workflows.",
    type: "website",
  },
};

const faqGroups = [
  {
    title: "About Qrbuddy",
    description:
      "Understand what Qrbuddy is and how it fits into your organization.",
    questions: [
      {
        question: "What is Qrbuddy?",
        answer:
          "Qrbuddy is an operational management platform designed to help organizations structure, manage and measure day-to-day work. It connects requests, workflows, SOPs, assets, audits, compliance, feedback and other operational activities through one connected platform.",
      },
      {
        question: "Who is Qrbuddy designed for?",
        answer:
          "Qrbuddy is designed for organizations that manage multiple teams, departments, recurring processes, service requests, assets, compliance requirements or operational workflows. It can be adapted to different industries and operating environments.",
      },
      {
        question: "Is Qrbuddy only for hospitals?",
        answer:
          "No. Qrbuddy is not limited to healthcare. Its underlying operating model can be configured for healthcare, hospitality, manufacturing, education, retail, services, corporate and enterprise environments, as well as other organizations with structured operational requirements.",
      },
      {
        question: "What problem does Qrbuddy solve?",
        answer:
          "Qrbuddy helps reduce operational fragmentation. Instead of relying on disconnected spreadsheets, messages, calls and manual follow-ups, teams can capture work, assign ownership, execute processes, record evidence and analyse performance through a connected system.",
      },
    ],
  },
  {
    title: "Platform & Modules",
    description:
      "Explore the capabilities that can be connected within Qrbuddy.",
    questions: [
      {
        question: "What modules are available in Qrbuddy?",
        answer:
          "Qrbuddy can support multiple operational capabilities including Helpdesk Management, Checklist Management, Asset Management, Feedback Management, Audit Management, Gatepass Management, Order Management, Compliance Management and Legal Case Management.",
      },
      {
        question: "Can different modules work together?",
        answer:
          "Yes. The platform is designed around a common operating model, allowing different workflows and operational functions to work together rather than operating as isolated point solutions.",
      },
      {
        question: "Can we use only the modules we need?",
        answer:
          "Qrbuddy can be structured around the operational requirements of an organization. This allows organizations to focus on the workflows and capabilities that are most relevant to their current needs while creating scope for broader operational management.",
      },
      {
        question: "Can Qrbuddy handle recurring tasks and checklists?",
        answer:
          "Yes. Recurring workflows can be structured around defined processes, assigned ownership, timelines, checks and evidence. This helps teams consistently execute activities that need to happen daily, weekly, monthly or at other defined intervals.",
      },
    ],
  },
  {
    title: "Workflows & Operations",
    description:
      "See how Qrbuddy turns operational activities into structured workflows.",
    questions: [
      {
        question: "How does a typical Qrbuddy workflow work?",
        answer:
          "A typical workflow can follow a simple operating cycle: Capture, Assign, Execute, Verify and Improve. A request or task is captured, routed to the appropriate owner, executed according to the required process, verified through checks or evidence and then analysed for improvement opportunities.",
      },
      {
        question: "Can we define ownership and SLA or TAT?",
        answer:
          "Yes. Workflows can be structured around ownership, expected turnaround times and escalation requirements so teams have greater visibility into what needs to be completed and when.",
      },
      {
        question: "Can Qrbuddy track evidence and completion?",
        answer:
          "Yes. Relevant workflows can include checks, records and evidence to make execution more visible and easier to review.",
      },
      {
        question: "Can Qrbuddy help identify recurring operational problems?",
        answer:
          "Yes. By capturing structured operational data over time, organizations can identify recurring requests, delays, exceptions, failures and other patterns that may require process improvement.",
      },
    ],
  },
  {
    title: "Industries",
    description:
      "Qrbuddy adapts to different operational environments.",
    questions: [
      {
        question: "Which industries can use Qrbuddy?",
        answer:
          "Qrbuddy can be adapted for healthcare, hospitality, manufacturing, education, retail and services, corporate and enterprise organizations, and other industries where teams need structured operational workflows.",
      },
      {
        question: "Can Qrbuddy be customized for our industry?",
        answer:
          "Yes. The platform is designed around configurable workflows and operational requirements rather than being restricted to a single industry-specific process.",
      },
      {
        question: "Can Qrbuddy be used across multiple departments?",
        answer:
          "Yes. Qrbuddy can support workflows across different departments and functions, helping organizations create a more consistent operating model while maintaining department-specific processes.",
      },
      {
        question: "Can one organization use Qrbuddy across multiple locations?",
        answer:
          "Qrbuddy can be structured for organizations operating across multiple teams, departments and locations. The appropriate configuration depends on the organization's workflow, access and reporting requirements.",
      },
    ],
  },
  {
    title: "Implementation",
    description:
      "Understand how Qrbuddy can be introduced into your organization.",
    questions: [
      {
        question: "How is Qrbuddy implemented?",
        answer:
          "Implementation typically starts by understanding the organization's operational processes and priorities. Relevant workflows, ownership structures, modules and reporting requirements can then be configured around those operational needs.",
      },
      {
        question: "Do we need to change our existing processes?",
        answer:
          "Not necessarily. Qrbuddy is intended to bring structure and visibility to existing operational processes. During implementation, teams can identify where processes should remain unchanged and where standardization or improvement would create additional value.",
      },
      {
        question: "How quickly can we start?",
        answer:
          "The implementation timeline depends on the number of workflows, modules, teams, locations and integrations involved. A walkthrough with the Intellisia team can help determine an appropriate implementation approach.",
      },
      {
        question: "Can our team receive training?",
        answer:
          "Implementation can include guidance for relevant users and teams so that the platform can be adopted effectively within the organization's operating environment.",
      },
    ],
  },
  {
    title: "Security, Data & Access",
    description:
      "Important questions about managing operational information.",
    questions: [
      {
        question: "How is access to Qrbuddy managed?",
        answer:
          "Access can be structured around organizational roles, responsibilities and operational requirements. The exact access model depends on the configuration and deployment requirements of each organization.",
      },
      {
        question: "Can different teams have different access?",
        answer:
          "Yes. Operational platforms commonly require different levels of access for administrators, managers, supervisors and operational users. Qrbuddy can be structured around the access requirements defined during implementation.",
      },
      {
        question: "Does Qrbuddy maintain operational records?",
        answer:
          "Qrbuddy is designed to create structured records of operational activities, including relevant requests, tasks, checks, evidence and workflow status, depending on the modules being used.",
      },
    ],
  },
];

const quickAnswers = [
  "Industry-agnostic platform",
  "Modular operational capabilities",
  "Workflow-driven execution",
  "Ownership and SLA/TAT visibility",
  "Evidence and auditability",
  "Operational analytics",
];

function FAQItem({
  question,
  answer,
}: {
  question: string;
  answer: string;
}) {
  return (
    <details className="group rounded-[18px] border border-[#dce6ee] bg-white transition duration-300 hover:border-[#c8d9e7] hover:shadow-[0_8px_28px_rgba(16,45,70,0.05)]">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-5 px-5 py-5 md:px-6">
        <span className="text-[15px] font-bold leading-[1.5] text-[#0b1b2b] md:text-[16px]">
          {question}
        </span>

        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[#f0f6fb] text-[#155eef] transition-transform duration-300 group-open:rotate-180">
          <ChevronDown size={17} />
        </span>
      </summary>

      <div className="border-t border-[#edf1f4] px-5 pb-5 pt-4 md:px-6 md:pb-6">
        <p className="text-sm leading-[1.8] text-[#607083]">
          {answer}
        </p>
      </div>
    </details>
  );
}

export default function FAQPage() {
  return (
    <main>
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#f5faff] via-[#f8fbfd] to-white py-14 md:py-[88px]">
        <div className="absolute left-1/2 top-[-160px] h-[430px] w-[760px] -translate-x-1/2 rounded-full bg-[#dcecff]/40 blur-3xl" />

        <div className="relative mx-auto w-[calc(100%-28px)] max-w-[1000px] md:w-[calc(100%-40px)]">
          {/* <div className="mb-8 text-[13px] text-[#738495]">
            <Link
              href="/"
              className="transition hover:text-[#155eef]"
            >
              Home
            </Link>{" "}
            / FAQ
          </div> */}

          <div className="text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#cfe0ee] bg-white px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.1em] text-[#15519d] shadow-sm">
              <HelpCircle size={14} />
              Frequently Asked Questions
            </span>

            <h1 className="mx-auto mt-6 max-w-[850px] text-[clamp(42px,6vw,68px)] font-extrabold leading-[1.03] tracking-[-0.045em] text-[#0b1b2b]">
              Everything you need to know about{" "}
              <span className="text-[#155eef]">Qrbuddy.</span>
            </h1>

            <p className="mx-auto mt-6 max-w-[720px] text-[16px] leading-[1.8] text-[#607083] md:text-[18px]">
              Learn how Qrbuddy helps organizations connect workflows,
              accountability, evidence and operational performance through
              one connected platform.
            </p>
          </div>

          {/* Quick value strip */}
          <div className="mt-10 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {quickAnswers.map((item) => (
              <div
                key={item}
                className="flex items-center gap-2.5 rounded-xl border border-[#dce6ee] bg-white/90 px-4 py-3 text-left shadow-sm"
              >
                <CheckCircle2
                  size={16}
                  className="shrink-0 text-[#0c9766]"
                />
                <span className="text-xs font-semibold text-[#41566a]">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ CONTENT */}
      <section className="bg-white py-[68px] md:py-[100px]">
        <div className="mx-auto w-[calc(100%-28px)] max-w-[1000px] md:w-[calc(100%-40px)]">
          <div className="space-y-14">
            {faqGroups.map((group, groupIndex) => (
              <section key={group.title}>
                <div className="mb-6">
                  <div className="flex items-center gap-3">
                    <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#eaf3ff] text-[11px] font-extrabold text-[#155eef]">
                      {String(groupIndex + 1).padStart(2, "0")}
                    </span>

                    <h2 className="text-[24px] font-extrabold tracking-[-0.025em] text-[#0b1b2b] md:text-[28px]">
                      {group.title}
                    </h2>
                  </div>

                  <p className="mt-2 ml-12 max-w-[680px] text-sm leading-[1.7] text-[#738495]">
                    {group.description}
                  </p>
                </div>

                <div className="space-y-3">
                  {group.questions.map((faq) => (
                    <FAQItem
                      key={faq.question}
                      question={faq.question}
                      answer={faq.answer}
                    />
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#f6fafc] py-[72px] md:py-[100px]">
        <div className="mx-auto w-[calc(100%-28px)] max-w-[900px] text-center md:w-[calc(100%-40px)]">
          <div className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-[#eaf3ff] text-[#155eef]">
            <MessageCircle size={22} />
          </div>

          <h2 className="mt-5 text-[clamp(34px,5vw,54px)] font-extrabold leading-[1.06] tracking-[-0.04em] text-[#0b1b2b]">
            Still have questions?
          </h2>

          <p className="mx-auto mt-4 max-w-[650px] text-[16px] leading-[1.8] text-[#607083]">
            Tell us about your organization and operational requirements.
            Our team can walk you through how Qrbuddy could fit into your
            workflows.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#155eef] px-5 py-3.5 text-sm font-bold text-white shadow-[0_10px_25px_rgba(21,94,239,0.2)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#0f52d6]"
            >
              Talk to our team
              <ArrowRight size={16} />
            </Link>

            <Link
              href="/qrbuddy"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#d4e0e8] bg-white px-5 py-3.5 text-sm font-bold text-[#0b1b2b] transition duration-300 hover:-translate-y-0.5"
            >
              Explore Qrbuddy
            </Link>
          </div>
        </div>
      </section>

      {/* SEO-friendly bottom context */}
      <section className="border-t border-[#e5edf2] bg-white py-10">
        <div className="mx-auto w-[calc(100%-28px)] max-w-[900px] md:w-[calc(100%-40px)]">
          <p className="text-center text-xs leading-[1.8] text-[#8a98a5]">
            Qrbuddy by Intellisia Technologies is an operational management
            platform for organizations looking to connect workflows,
            requests, SOPs, assets, audits, compliance, feedback and
            operational performance in one system.
          </p>
        </div>
      </section>
    </main>
  );
}