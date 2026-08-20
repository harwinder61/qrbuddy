import type { Metadata } from "next";
import { ArrowRight, CheckCircle2, HelpCircle, ShieldCheck } from "lucide-react";
import Link from "next/link";
import FAQAccordion from "@/components/FAQAccordion";

export const metadata: Metadata = {
  title: "FAQ | Qrbuddy Hospital Operations Platform",
  description:
    "Find answers about Qrbuddy, Intellisia Technologies' hospital operational excellence platform, including workflows, SOPs, service requests, assets, audits, feedback and compliance.",
  keywords: [
    "Qrbuddy FAQ",
    "hospital operations software FAQ",
    "hospital workflow management software",
    "hospital service request software",
    "hospital SOP management",
    "hospital asset management software",
    "hospital audit software",
    "hospital compliance software",
  ],
  alternates: {
    canonical: "/faq",
  },
  openGraph: {
    title: "Qrbuddy FAQ | Intellisia Technologies",
    description:
      "Answers to common questions about Qrbuddy and hospital operational excellence.",
    type: "website",
  },
};

const faqGroups = [
  {
    title: "About Qrbuddy",
    description: "Understand the platform and the operating model behind it.",
    questions: [
      {
        question: "What is Qrbuddy?",
        answer:
          "Qrbuddy is Intellisia Technologies' hospital operational excellence platform. It is designed to connect operational workflows such as service requests, SOP-driven execution, asset management, audits, feedback, compliance and related activities into a measurable operating model.",
      },
      {
        question: "What problem does Qrbuddy solve?",
        answer:
          "Qrbuddy addresses operational problems caused by fragmented requests, person-dependent follow-up, unclear ownership, inconsistent execution and limited visibility into what has been completed. The platform brings these activities into structured, accountable workflows.",
      },
      {
        question: "How does Qrbuddy work?",
        answer:
          "The Qrbuddy operating model follows five connected stages: Request, Assign, Execute, Verify and Improve. A requirement or exception is captured, routed to the appropriate owner, executed through the relevant workflow, verified with evidence or checks, and then analysed for recurring gaps and improvement opportunities.",
      },
      {
        question: "Is Qrbuddy a hospital information system?",
        answer:
          "Qrbuddy is positioned around hospital operational excellence rather than replacing a hospital information system. Its focus is on operational workflows, accountability, execution, evidence, audits, assets, feedback and continuous improvement.",
      },
    ],
  },

  {
    title: "Modules & Workflows",
    description: "Explore how the different Qrbuddy capabilities fit together.",
    questions: [
      {
        question: "What modules are available in Qrbuddy?",
        answer:
          "Qrbuddy is structured around multiple operational modules covering areas such as service requests, SOPs, assets, audits, feedback, compliance, legal, HR and analytics. The exact configuration can be aligned to the hospital's operational requirements.",
      },
      {
        question: "Can service requests be assigned to specific teams?",
        answer:
          "Yes. The operating model is designed around ownership and routing. Requests can be directed to the appropriate owner or team with turnaround expectations such as TAT or SLA, creating clearer accountability for execution.",
      },
      {
        question: "How does Qrbuddy support SOP-driven execution?",
        answer:
          "Qrbuddy connects operational activities with defined workflows and SOPs so teams have a structured process to follow rather than relying entirely on person-dependent follow-up.",
      },
      {
        question: "Can Qrbuddy capture evidence of completed work?",
        answer:
          "Evidence and verification are part of the Qrbuddy operating model. Workflows can include checks, validation and evidence capture so that completion is more measurable and auditable.",
      },
      {
        question: "Does Qrbuddy provide analytics?",
        answer:
          "Analytics are part of the platform's operating model. The objective is to help management identify workload, turnaround performance, recurring gaps, exceptions and operational trends rather than simply recording individual activities.",
      },
    ],
  },

  {
    title: "Hospital Use Cases",
    description: "See where Qrbuddy can support hospital operations.",
    questions: [
      {
        question: "Which hospital departments can use Qrbuddy?",
        answer:
          "Qrbuddy can support workflows across operational and support functions of a hospital. Depending on the implementation, this can include engineering, housekeeping, security, administration, HR, compliance, quality and other teams responsible for operational execution.",
      },
      {
        question: "Can Qrbuddy be used for facility and engineering requests?",
        answer:
          "Yes. Facility and engineering-related requests can be structured around request capture, ownership, turnaround expectations, execution and verification.",
      },
      {
        question: "Can Qrbuddy support housekeeping operations?",
        answer:
          "Qrbuddy can be configured for operational workflows such as housekeeping requests, task ownership, SOP-driven execution, checks and verification, depending on the hospital's requirements.",
      },
      {
        question: "Can Qrbuddy support audits and compliance workflows?",
        answer:
          "Audits and compliance are part of the Qrbuddy platform structure. The workflow approach is intended to make checks, actions, evidence and follow-up more visible and accountable.",
      },
      {
        question: "Can Qrbuddy support patient or service feedback?",
        answer:
          "Feedback is one of the platform's operational areas. Feedback can be incorporated into workflows so that issues and opportunities are not simply collected but can be routed, acted upon and analysed.",
      },
    ],
  },

  {
    title: "Implementation",
    description: "Questions about adopting Qrbuddy within a hospital.",
    questions: [
      {
        question: "How is Qrbuddy implemented in a hospital?",
        answer:
          "Implementation should begin by understanding the hospital's operational workflows, teams, ownership structures, SOPs and reporting requirements. Qrbuddy can then be configured around the workflows and operational areas that are most important to the organisation.",
      },
      {
        question: "Can Qrbuddy be configured around our existing processes?",
        answer:
          "The platform is designed around operational workflows, allowing the implementation approach to be aligned with the hospital's existing processes, responsibilities and requirements.",
      },
      {
        question: "Do we need to implement every module at once?",
        answer:
          "Not necessarily. A hospital can prioritise the operational areas that require the greatest improvement and expand the platform as additional workflows are brought into the operating model.",
      },
      {
        question: "How do we determine which workflows should be implemented first?",
        answer:
          "A practical starting point is to identify high-volume requests, recurring operational failures, unclear ownership, SLA or TAT issues, audit gaps and workflows that currently depend heavily on manual follow-up. These areas can then be prioritised for structured execution.",
      },
    ],
  },

  {
    title: "Management & Reporting",
    description: "Questions for hospital leadership and operational teams.",
    questions: [
      {
        question: "How does Qrbuddy help hospital management?",
        answer:
          "Qrbuddy is designed to provide greater visibility into operational execution. Instead of relying only on individual follow-ups, management can use workflow data, ownership, turnaround expectations, evidence and analytics to understand what is happening and where improvement is required.",
      },
      {
        question: "Can management identify recurring operational problems?",
        answer:
          "Yes. The Improve stage of the operating model is specifically focused on analysing trends, gaps and recurring failures so that operational issues can be identified and addressed systematically.",
      },
      {
        question: "Does Qrbuddy help with accountability?",
        answer:
          "Accountability is a core part of the Qrbuddy model. Requests and tasks can be associated with ownership, turnaround expectations and verification, helping teams move from informal follow-up to structured execution.",
      },
    ],
  },

  {
    title: "Getting Started",
    description: "Everything you need to take the next step.",
    questions: [
      {
        question: "How can I see Qrbuddy in action?",
        answer:
          "You can request a walkthrough with the Intellisia Technologies team. The walkthrough can focus on the hospital workflows and operational areas that are most relevant to your organisation.",
      },
      {
        question: "Who is Qrbuddy designed for?",
        answer:
          "Qrbuddy is designed for hospitals and healthcare organisations looking to improve operational visibility, accountability, workflow execution, evidence, compliance and continuous improvement.",
      },
      {
        question: "Can Qrbuddy be evaluated for our hospital before implementation?",
        answer:
          "The best next step is to request a walkthrough and discuss your current operational workflows, pain points and priorities with the Intellisia Technologies team.",
      },
    ],
  },
];

const allFaqs = faqGroups.flatMap((group) => group.questions);

export default function FAQPage() {
  return (
    <main className="bg-white">

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-slate-100 bg-[#f6f9fc]">
        <div className="absolute -left-32 top-10 h-72 w-72 rounded-full bg-blue-100/50 blur-3xl" />
        <div className="absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-cyan-100/40 blur-3xl" />

        <div className="relative mx-auto max-w-[1180px] px-5 pb-20 pt-20 sm:px-8 lg:px-0 lg:pb-24 lg:pt-28">

          <div className="mx-auto max-w-3xl text-center">

            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-blue-600 shadow-sm">
              <HelpCircle className="h-3.5 w-3.5" />
              Qrbuddy FAQ
            </div>

            <h1 className="mt-7 text-4xl font-extrabold leading-[1.05] tracking-[-0.045em] text-[#0b1b2b] sm:text-5xl lg:text-6xl">
              Questions about
              <span className="block text-blue-600">
                Qrbuddy?
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-[#5d6e7f] sm:text-lg">
              Learn how Qrbuddy helps hospitals bring service requests,
              workflows, SOPs, assets, audits, feedback and compliance into
              a more accountable operating model.
            </p>

          </div>

          {/* Trust points */}
          <div className="mx-auto mt-10 flex max-w-3xl flex-wrap justify-center gap-x-7 gap-y-3">

            {[
              "Hospital-focused workflows",
              "Ownership & accountability",
              "SLA / TAT visibility",
              "Evidence & verification",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 text-xs font-semibold text-slate-600"
              >
                <CheckCircle2 className="h-4 w-4 text-blue-600" />
                {item}
              </div>
            ))}

          </div>

        </div>
      </section>

      {/* FAQ Content */}
      <section className="mx-auto max-w-[1180px] px-5 py-16 sm:px-8 lg:py-24">

        <div className="space-y-14">

          {faqGroups.map((group) => (
            <section key={group.title}>

              <div className="mb-6">
                <h2 className="text-2xl font-extrabold tracking-[-0.025em] text-[#0b1b2b]">
                  {group.title}
                </h2>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  {group.description}
                </p>
              </div>

              <FAQAccordion questions={group.questions} />

            </section>
          ))}

        </div>

      </section>

      {/* CTA */}
      <section className="border-t border-slate-100 bg-[#f6f9fc]">
        <div className="mx-auto max-w-[1100px] px-5 py-16 sm:px-8 lg:py-20">

          <div className="relative overflow-hidden rounded-[28px] bg-[#0b1b2b] px-7 py-12 text-center sm:px-12">

            <div className="absolute -left-20 -top-20 h-56 w-56 rounded-full bg-blue-600/20 blur-3xl" />
            <div className="absolute -bottom-24 -right-20 h-64 w-64 rounded-full bg-cyan-500/10 blur-3xl" />

            <div className="relative">

              <ShieldCheck className="mx-auto h-9 w-9 text-blue-400" />

              <h2 className="mx-auto mt-5 max-w-2xl text-3xl font-extrabold tracking-[-0.035em] text-white sm:text-4xl">
                Still have questions?
              </h2>

              <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-slate-400 sm:text-base">
                See how Qrbuddy can fit into your hospital's operational
                workflows. Request a walkthrough with the Intellisia
                Technologies team.
              </p>

              <div className="mt-8 flex flex-wrap justify-center gap-3">

                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-500"
                >
                  Request a walkthrough
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>

                <Link
                  href="/qrbuddy"
                  className="inline-flex items-center rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white/10"
                >
                  Explore Qrbuddy
                </Link>

              </div>

            </div>
          </div>

        </div>
      </section>

    </main>
  );
}

/* -------------------------------------------------------------------------- */
/* FAQ JSON-LD                                                                */
/* -------------------------------------------------------------------------- */

export function FAQSchema() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: allFaqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
        }),
      }}
    />
  );
}