import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  FileText,
  Lock,
  Mail,
  ShieldCheck,
  UserCheck,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Read the Terms & Conditions governing use of the Intellisia Technologies website and Qrbuddy hospital operations platform.",
  keywords: [
    "Intellisia Technologies terms and conditions",
    "Qrbuddy terms and conditions",
    "Qrbuddy terms of service",
    "hospital software terms",
    "healthcare software terms",
    "hospital operations software",
  ],
  alternates: {
    canonical: "/terms-and-conditions",
  },
  openGraph: {
    title: "Terms & Conditions | Intellisia Technologies",
    description:
      "Terms governing access to the Intellisia Technologies website and use of Qrbuddy.",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const sections = [
  {
    id: "acceptance",
    title: "1. Acceptance of Terms",
  },
  {
    id: "about",
    title: "2. About Intellisia Technologies",
  },
  {
    id: "qrbuddy",
    title: "3. Qrbuddy Platform",
  },
  {
    id: "eligibility",
    title: "4. Eligibility and Authority",
  },
  {
    id: "accounts",
    title: "5. Accounts and Access",
  },
  {
    id: "customer-responsibilities",
    title: "6. Customer Responsibilities",
  },
  {
    id: "acceptable-use",
    title: "7. Acceptable Use",
  },
  {
    id: "customer-data",
    title: "8. Customer Data",
  },
  {
    id: "intellectual-property",
    title: "9. Intellectual Property",
  },
  {
    id: "third-party",
    title: "10. Third-Party Services",
  },
  {
    id: "fees",
    title: "11. Fees and Payments",
  },
  {
    id: "availability",
    title: "12. Availability and Changes",
  },
  {
    id: "confidentiality",
    title: "13. Confidentiality",
  },
  {
    id: "security",
    title: "14. Security",
  },
  {
    id: "disclaimer",
    title: "15. Disclaimers",
  },
  {
    id: "liability",
    title: "16. Limitation of Liability",
  },
  {
    id: "indemnification",
    title: "17. Indemnification",
  },
  {
    id: "termination",
    title: "18. Suspension and Termination",
  },
  {
    id: "governing-law",
    title: "19. Governing Law",
  },
  {
    id: "changes",
    title: "20. Changes to These Terms",
  },
  {
    id: "contact",
    title: "21. Contact Us",
  },
];

export default function TermsAndConditionsPage() {
  const lastUpdated = "20 August 2026";

  return (
    <main className="bg-white text-[#0b1b2b]">

      {/* ============================================================
          HERO
      ============================================================ */}

      <section className="relative overflow-hidden border-b border-slate-100 bg-[#f5f9fd]">

        <div className="absolute -left-40 -top-40 h-[420px] w-[420px] rounded-full bg-blue-100/60 blur-3xl" />

        <div className="absolute -bottom-40 -right-40 h-[420px] w-[420px] rounded-full bg-cyan-100/40 blur-3xl" />

        <div className="relative mx-auto max-w-[1180px] px-5 pb-16 pt-8 sm:px-8 lg:px-10 lg:pb-20">

          {/* Breadcrumb */}

          <nav
            aria-label="Breadcrumb"
            className="mb-10 flex items-center gap-1.5 text-xs font-medium text-slate-500"
          >
            <Link
              href="/"
              className="transition hover:text-blue-600"
            >
              Home
            </Link>

            <ChevronRight className="h-3.5 w-3.5 text-slate-300" />

            <span className="font-semibold text-slate-700">
              Terms & Conditions
            </span>
          </nav>

          <div className="max-w-3xl">

            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.14em] text-blue-700 shadow-sm">
              <FileText className="h-3.5 w-3.5" />
              Terms of Use
            </div>

            <h1 className="mt-6 text-4xl font-extrabold leading-[1.05] tracking-[-0.05em] sm:text-5xl lg:text-6xl">
              Terms & Conditions
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
              These terms establish the conditions under which you may access
              the Intellisia Technologies website and use services provided
              through Qrbuddy.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-500">

              <span>
                Last updated:{" "}
                <span className="text-slate-700">
                  {lastUpdated}
                </span>
              </span>

              <span className="hidden h-1 w-1 rounded-full bg-slate-300 sm:block" />

              <span>
                Intellisia Technologies
              </span>

            </div>

          </div>

        </div>

      </section>


      {/* ============================================================
          CONTENT
      ============================================================ */}

      <section className="mx-auto max-w-[1180px] px-5 py-16 sm:px-8 lg:py-20">

        <div className="grid gap-12 lg:grid-cols-[250px_minmax(0,1fr)]">

          {/* ========================================================
              SIDEBAR
          ======================================================== */}

          <aside className="lg:sticky lg:top-28 lg:self-start">

            <div className="rounded-2xl border border-slate-200 bg-[#f8fafc] p-5">

              <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.14em] text-blue-600">
                On this page
              </p>

              <nav className="space-y-1">

                {sections.map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="block rounded-lg px-3 py-2 text-xs font-medium leading-5 text-slate-600 transition hover:bg-white hover:text-blue-600"
                  >
                    {section.title}
                  </a>
                ))}

              </nav>

            </div>

          </aside>


          {/* ========================================================
              TERMS CONTENT
          ======================================================== */}

          <article className="max-w-[800px]">

            {/* INTRO */}

            <div className="rounded-2xl border border-blue-100 bg-blue-50/60 p-6 sm:p-7">

              <div className="flex gap-4">

                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />

                <div>

                  <h2 className="text-base font-extrabold text-[#0b1b2b]">
                    Please read these terms carefully
                  </h2>

                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    By accessing this website or using Qrbuddy, you agree to
                    comply with these Terms & Conditions. If you are using
                    Qrbuddy on behalf of an organisation, you confirm that you
                    have the authority to accept these terms on that
                    organisation&apos;s behalf.
                  </p>

                </div>

              </div>

            </div>


            {/* 1 */}

            <PolicySection
              id="acceptance"
              title="1. Acceptance of Terms"
            >

              <p>
                These Terms & Conditions govern your access to and use of the
                Intellisia Technologies website, including its content,
                resources, forms and related services, as well as the Qrbuddy
                software platform where these terms are applicable.
              </p>

              <p>
                By accessing the website, submitting an enquiry, requesting a
                demonstration, creating an account or using Qrbuddy, you agree
                to these Terms & Conditions.
              </p>

              <p>
                If you do not agree with these terms, you should not use the
                applicable website or service.
              </p>

            </PolicySection>


            {/* 2 */}

            <PolicySection
              id="about"
              title="2. About Intellisia Technologies"
            >

              <p>
                Intellisia Technologies develops technology intended to help
                hospitals and healthcare organisations manage operational
                workflows, service requests, SOP-driven processes, assets,
                audits, feedback, compliance activities and related
                operational information.
              </p>

              <p>
                Qrbuddy is the software platform through which certain of
                these capabilities may be provided.
              </p>

            </PolicySection>


            {/* 3 */}

            <PolicySection
              id="qrbuddy"
              title="3. Qrbuddy Platform"
            >

              <p>
                Qrbuddy is an operational software platform designed to
                support structured workflows within hospitals and healthcare
                organisations.
              </p>

              <p>
                Depending on the customer's configuration, Qrbuddy may provide
                functionality relating to:
              </p>

              <ul>
                <li>Service requests and task management.</li>
                <li>Workflow assignment and ownership.</li>
                <li>SOP and process management.</li>
                <li>Asset and operational management.</li>
                <li>Audits, inspections and evidence.</li>
                <li>Feedback and service recovery.</li>
                <li>Compliance-related workflows.</li>
                <li>Operational reporting and analytics.</li>
              </ul>

              <p>
                Features may differ depending on the customer's plan,
                configuration, implementation and commercial agreement with
                Intellisia Technologies.
              </p>

            </PolicySection>


            {/* 4 */}

            <PolicySection
              id="eligibility"
              title="4. Eligibility and Authority"
            >

              <p>
                Qrbuddy is intended primarily for organisations and
                professional users.
              </p>

              <p>
                If you access or use Qrbuddy on behalf of a hospital,
                healthcare organisation, company or other entity, you represent
                that you have the necessary authority to act on behalf of that
                entity.
              </p>

              <p>
                You are responsible for ensuring that individuals given access
                to your organisation's Qrbuddy environment are appropriately
                authorised.
              </p>

            </PolicySection>


            {/* 5 */}

            <PolicySection
              id="accounts"
              title="5. Accounts and Access"
            >

              <p>
                Certain Qrbuddy functionality may require an account or
                authenticated access.
              </p>

              <ul>
                <li>
                  Account information must be accurate and kept reasonably
                  current.
                </li>
                <li>
                  Login credentials must be kept confidential.
                </li>
                <li>
                  Users must not share credentials in a manner that bypasses
                  access controls.
                </li>
                <li>
                  Customers are responsible for managing appropriate user
                  permissions within their organisation.
                </li>
                <li>
                  Suspected unauthorised access should be reported promptly.
                </li>
              </ul>

              <p>
                Intellisia Technologies may restrict or suspend access where
                reasonably necessary to protect the platform, users, customer
                data or security of the service.
              </p>

            </PolicySection>


            {/* 6 */}

            <PolicySection
              id="customer-responsibilities"
              title="6. Customer Responsibilities"
            >

              <p>
                Customers are responsible for their use of Qrbuddy and for
                ensuring that their use of the platform is appropriate for
                their operational and regulatory requirements.
              </p>

              <ul>
                <li>
                  Configure workflows and permissions appropriately.
                </li>
                <li>
                  Ensure authorised personnel use the platform correctly.
                </li>
                <li>
                  Maintain appropriate internal policies and procedures.
                </li>
                <li>
                  Verify operational information entered into the platform.
                </li>
                <li>
                  Maintain appropriate controls over customer-managed
                  integrations and devices.
                </li>
                <li>
                  Comply with applicable laws and regulations.
                </li>
              </ul>

            </PolicySection>


            {/* 7 */}

            <PolicySection
              id="acceptable-use"
              title="7. Acceptable Use"
            >

              <p>
                You agree not to use the website or Qrbuddy to:
              </p>

              <ul>
                <li>
                  Violate applicable laws or regulations.
                </li>
                <li>
                  Gain unauthorised access to systems, accounts or data.
                </li>
                <li>
                  Circumvent security or authentication controls.
                </li>
                <li>
                  Introduce malware, malicious code or harmful software.
                </li>
                <li>
                  Interfere with the availability or operation of the service.
                </li>
                <li>
                  Reverse engineer or attempt to extract source code except
                  where permitted by applicable law.
                </li>
                <li>
                  Use the service to infringe another party&apos;s rights.
                </li>
                <li>
                  Misrepresent your identity, organisation or authority.
                </li>
                <li>
                  Use the service for purposes prohibited by your agreement
                  with Intellisia Technologies.
                </li>
              </ul>

            </PolicySection>


            {/* 8 */}

            <PolicySection
              id="customer-data"
              title="8. Customer Data"
            >

              <p>
                Customers may submit or generate information through Qrbuddy
                as part of their operational workflows. Such information may
                include requests, tasks, workflow records, audit information,
                asset records, feedback, compliance records and other
                operational data.
              </p>

              <p>
                As between Intellisia Technologies and the customer, the
                customer retains its rights in its own customer data, subject
                to the rights necessary for Intellisia Technologies to provide
                and support the service.
              </p>

              <p>
                Customers are responsible for ensuring that they have the
                necessary rights, permissions and lawful basis to submit and
                process information through Qrbuddy.
              </p>

              <p>
                Additional provisions relating to customer data may be
                included in a separate agreement, order form or data
                processing agreement.
              </p>

            </PolicySection>


            {/* 9 */}

            <PolicySection
              id="intellectual-property"
              title="9. Intellectual Property"
            >

              <p>
                The Intellisia Technologies website, Qrbuddy platform and
                associated software, designs, interfaces, branding, logos,
                documentation, content and technology are owned by or licensed
                to Intellisia Technologies unless otherwise stated.
              </p>

              <p>
                These Terms & Conditions do not transfer ownership of
                Intellisia Technologies&apos; intellectual property to you.
              </p>

              <p>
                You may not reproduce, distribute, modify, publicly display,
                sell or create derivative works from our proprietary materials
                except where expressly permitted by us or applicable law.
              </p>

            </PolicySection>


            {/* 10 */}

            <PolicySection
              id="third-party"
              title="10. Third-Party Services"
            >

              <p>
                Qrbuddy or the website may integrate with or rely on
                third-party services, platforms, hosting providers, analytics
                services or other technologies.
              </p>

              <p>
                Third-party services may be governed by their own terms and
                privacy policies. Intellisia Technologies is not responsible
                for third-party services outside its reasonable control.
              </p>

              <p>
                Customers are responsible for ensuring that any third-party
                service they connect to Qrbuddy is properly authorised and
                configured.
              </p>

            </PolicySection>


            {/* 11 */}

            <PolicySection
              id="fees"
              title="11. Fees and Payments"
            >

              <p>
                Certain Qrbuddy features or services may be provided on a paid
                subscription or commercial basis.
              </p>

              <p>
                Pricing, billing frequency, subscription terms, implementation
                fees, usage limits and payment obligations will be governed by
                the applicable proposal, order form, subscription agreement or
                other commercial agreement between the customer and Intellisia
                Technologies.
              </p>

              <p>
                If no paid commercial agreement applies, access to a particular
                service or feature may be subject to availability or
                promotional terms communicated separately.
              </p>

            </PolicySection>


            {/* 12 */}

            <PolicySection
              id="availability"
              title="12. Availability and Changes"
            >

              <p>
                We aim to provide reliable and continuously improving
                services, but we do not guarantee that the website or Qrbuddy
                will always be available, uninterrupted or error-free.
              </p>

              <p>
                Services may occasionally be unavailable because of
                maintenance, upgrades, security events, infrastructure
                failures, third-party dependencies or circumstances outside
                our reasonable control.
              </p>

              <p>
                We may modify, update, add or remove features from the website
                or Qrbuddy from time to time.
              </p>

            </PolicySection>


            {/* 13 */}

            <PolicySection
              id="confidentiality"
              title="13. Confidentiality"
            >

              <p>
                Each party may receive confidential information from the other
                in connection with the provision or use of the services.
              </p>

              <p>
                Confidential information should be used only for the purposes
                for which it was disclosed and should not be disclosed to
                unauthorised third parties, subject to applicable law and
                contractual obligations.
              </p>

              <p>
                Confidentiality obligations may be further defined in a
                separate agreement between Intellisia Technologies and a
                customer.
              </p>

            </PolicySection>


            {/* 14 */}

            <PolicySection
              id="security"
              title="14. Security"
            >

              <div className="grid gap-4 sm:grid-cols-2">

                <InfoCard
                  icon={Lock}
                  title="Security controls"
                  text="Reasonable technical and organisational safeguards are used to protect the platform and information."
                />

                <InfoCard
                  icon={UserCheck}
                  title="Access management"
                  text="Access should be limited to authorised users and managed according to customer requirements."
                />

              </div>

              <p>
                Customers are responsible for maintaining the security of
                credentials, devices, networks and integrations under their
                control.
              </p>

            </PolicySection>


            {/* 15 */}

            <PolicySection
              id="disclaimer"
              title="15. Disclaimers"
            >

              <p>
                The website and its content are provided for general
                informational purposes. While we aim to keep information
                accurate and useful, we do not warrant that all content will
                always be complete, current or error-free.
              </p>

              <p>
                Qrbuddy is an operational software platform. It is not a
                substitute for professional medical judgement, clinical
                decision-making, legal advice, regulatory advice or an
                organisation&apos;s own policies and procedures.
              </p>

              <p className="font-semibold text-slate-700">
                Customers remain responsible for decisions made by their
                personnel and for the operational, clinical and regulatory
                processes they choose to manage using the platform.
              </p>

            </PolicySection>


            {/* 16 */}

            <PolicySection
              id="liability"
              title="16. Limitation of Liability"
            >

              <p>
                To the maximum extent permitted by applicable law, Intellisia
                Technologies will not be liable for indirect, incidental,
                special, consequential or punitive damages arising from or
                related to use of the website or services.
              </p>

              <p>
                This may include loss of profits, revenue, business
                opportunities, goodwill or anticipated savings, subject to
                applicable law and the terms of any separate commercial
                agreement.
              </p>

              <p>
                Where a separate customer agreement contains specific
                liability provisions, those provisions will govern to the
                extent of any conflict.
              </p>

            </PolicySection>


            {/* 17 */}

            <PolicySection
              id="indemnification"
              title="17. Indemnification"
            >

              <p>
                To the extent permitted by applicable law, customers may be
                responsible for claims, losses or expenses arising from their
                unlawful use of the services, violation of these terms,
                infringement of third-party rights or misuse of the platform
                by their authorised users.
              </p>

              <p>
                Specific indemnification obligations may be established in a
                separate commercial agreement.
              </p>

            </PolicySection>


            {/* 18 */}

            <PolicySection
              id="termination"
              title="18. Suspension and Termination"
            >

              <p>
                Access to Qrbuddy may be suspended or terminated where
                reasonably necessary, including where:
              </p>

              <ul>
                <li>
                  A customer materially breaches applicable terms.
                </li>
                <li>
                  Continued access creates a security risk.
                </li>
                <li>
                  The service is being used unlawfully or abusively.
                </li>
                <li>
                  Required payments remain outstanding under an applicable
                  commercial agreement.
                </li>
                <li>
                  Termination is otherwise permitted by the applicable
                  agreement.
                </li>
              </ul>

              <p>
                Where appropriate, we may provide reasonable notice or an
                opportunity to address a breach before suspension or
                termination.
              </p>

            </PolicySection>


            {/* 19 */}

            <PolicySection
              id="governing-law"
              title="19. Governing Law"
            >

              <p>
                These Terms & Conditions shall be governed by and interpreted
                in accordance with the laws applicable to Intellisia
                Technologies and its applicable contractual relationship with
                the customer.
              </p>

              <p>
                Any disputes will be subject to the jurisdiction and dispute
                resolution mechanisms specified in the applicable customer
                agreement, where one exists.
              </p>

              <p>
                For website-only use where no separate customer agreement
                applies, the applicable jurisdiction will be determined in
                accordance with the governing law provisions applicable to
                Intellisia Technologies.
              </p>

            </PolicySection>


            {/* 20 */}

            <PolicySection
              id="changes"
              title="20. Changes to These Terms"
            >

              <p>
                We may update these Terms & Conditions from time to time to
                reflect changes to our services, business practices, technology
                or legal requirements.
              </p>

              <p>
                When we make changes, we will update the “Last updated” date on
                this page. Continued use of the applicable services after
                updated terms become effective may constitute acceptance of
                those changes where permitted by applicable law.
              </p>

            </PolicySection>


            {/* 21 */}

            <PolicySection
              id="contact"
              title="21. Contact Us"
            >

              <div className="rounded-2xl border border-slate-200 bg-[#f8fafc] p-6">

                <div className="flex gap-4">

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <Mail className="h-5 w-5" />
                  </div>

                  <div>

                    <h3 className="text-base font-extrabold text-[#0b1b2b]">
                      Questions about these terms?
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      If you have questions about these Terms & Conditions,
                      Qrbuddy or our services, please contact our team.
                    </p>

                    <a
                      href="mailto:info@https://resources.qrbuddy.in"
                      className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-blue-600 transition hover:text-blue-700"
                    >
                      info@https://resources.qrbuddy.in
                      <ArrowRight className="h-4 w-4" />
                    </a>

                  </div>

                </div>

              </div>

            </PolicySection>


            {/* LEGAL NOTE */}

            <div className="mt-12 border-t border-slate-200 pt-8">

              <p className="text-xs leading-6 text-slate-400">
                This Terms & Conditions page is intended as a general
                website/service terms framework. It should be reviewed and
                adapted by qualified legal counsel to reflect Intellisia
                Technologies&apos; actual legal entity, commercial agreements,
                pricing model, service commitments, jurisdiction and applicable
                laws.
              </p>

            </div>

          </article>

        </div>

      </section>

    </main>
  );
}


/* ================================================================
   POLICY SECTION
   ================================================================ */

function PolicySection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className="scroll-mt-28 border-b border-slate-100 py-10 first:pt-12"
    >

      <h2 className="text-2xl font-extrabold tracking-[-0.03em] text-[#0b1b2b] sm:text-3xl">
        {title}
      </h2>

      <div className="mt-5 space-y-5 text-sm leading-7 text-slate-600">
        {children}
      </div>

    </section>
  );
}


/* ================================================================
   INFO CARD
   ================================================================ */

function InfoCard({
  icon: Icon,
  title,
  text,
}: {
  icon: typeof Lock;
  title: string;
  text: string;
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">

      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
        <Icon className="h-4 w-4" />
      </div>

      <h3 className="mt-4 text-sm font-extrabold text-[#0b1b2b]">
        {title}
      </h3>

      <p className="mt-2 text-xs leading-5 text-slate-500">
        {text}
      </p>

    </div>
  );
}