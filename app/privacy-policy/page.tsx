import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ChevronRight,
  Cookie,
  Database,
  Lock,
  Mail,
  ShieldCheck,
  UserCheck,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Read the Privacy Policy for Intellisia Technologies and Qrbuddy, including how we collect, use, protect and manage information.",
  keywords: [
    "Intellisia Technologies privacy policy",
    "Qrbuddy privacy policy",
    "hospital software privacy",
    "healthcare software privacy policy",
    "data protection",
    "hospital operations software",
  ],
  alternates: {
    canonical: "/privacy-policy",
  },
  openGraph: {
    title: "Privacy Policy | Intellisia Technologies",
    description:
      "Learn how Intellisia Technologies collects, uses and protects information across its website and Qrbuddy platform.",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const sections = [
  {
    id: "information-we-collect",
    title: "1. Information We Collect",
  },
  {
    id: "how-we-use-information",
    title: "2. How We Use Information",
  },
  {
    id: "qrbuddy-platform",
    title: "3. Qrbuddy Platform Data",
  },
  {
    id: "cookies",
    title: "4. Cookies and Analytics",
  },
  {
    id: "data-sharing",
    title: "5. Data Sharing and Disclosure",
  },
  {
    id: "data-security",
    title: "6. Data Security",
  },
  {
    id: "data-retention",
    title: "7. Data Retention",
  },
  {
    id: "your-rights",
    title: "8. Your Rights and Choices",
  },
  {
    id: "third-party-links",
    title: "9. Third-Party Websites and Services",
  },
  {
    id: "children",
    title: "10. Children's Privacy",
  },
  {
    id: "international-transfers",
    title: "11. International Data Transfers",
  },
  {
    id: "policy-changes",
    title: "12. Changes to This Privacy Policy",
  },
  {
    id: "contact",
    title: "13. Contact Us",
  },
];

export default function PrivacyPolicyPage() {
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
              Privacy Policy
            </span>
          </nav>

          <div className="max-w-3xl">

            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.14em] text-blue-700 shadow-sm">
              <ShieldCheck className="h-3.5 w-3.5" />
              Privacy & Data Protection
            </div>

            <h1 className="mt-6 text-4xl font-extrabold leading-[1.05] tracking-[-0.05em] sm:text-5xl lg:text-6xl">
              Privacy Policy
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
              We believe responsible handling of information is an essential
              part of building trusted technology for healthcare and hospital
              operations.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-500">

              <span>
                Last updated:{" "}
                <span className="text-slate-700">{lastUpdated}</span>
              </span>

              <span className="hidden h-1 w-1 rounded-full bg-slate-300 sm:block" />

              <span>Intellisia Technologies</span>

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
              POLICY CONTENT
          ======================================================== */}

          <article className="max-w-[800px]">

            {/* INTRO */}

            <div className="rounded-2xl border border-blue-100 bg-blue-50/60 p-6 sm:p-7">

              <div className="flex gap-4">

                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />

                <div>

                  <h2 className="text-base font-extrabold text-[#0b1b2b]">
                    Our approach to privacy
                  </h2>

                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    This Privacy Policy explains how Intellisia Technologies
                    collects, uses, stores and protects information when you
                    visit our website, communicate with us, or use services
                    provided through Qrbuddy.
                  </p>

                </div>

              </div>

            </div>


            {/* 1 */}

            <PolicySection
              id="information-we-collect"
              title="1. Information We Collect"
            >

              <p>
                Depending on how you interact with Intellisia Technologies,
                we may collect information that you voluntarily provide,
                information generated through your use of our website, and
                technical information required to operate and secure our
                services.
              </p>

              <h3>Information you provide</h3>

              <ul>
                <li>
                  Name and professional contact information.
                </li>
                <li>
                  Company, hospital or organisation details.
                </li>
                <li>
                  Email address and telephone number.
                </li>
                <li>
                  Information submitted through contact, enquiry or demo
                  request forms.
                </li>
                <li>
                  Communications and information you provide when contacting
                  our team.
                </li>
              </ul>

              <h3>Technical information</h3>

              <p>
                When you visit our website, certain technical information may
                be collected automatically, such as browser type, device
                information, approximate location, pages visited, referring
                pages, interaction information and other diagnostic data.
              </p>

            </PolicySection>


            {/* 2 */}

            <PolicySection
              id="how-we-use-information"
              title="2. How We Use Information"
            >

              <p>
                We use information collected through our website and services
                for legitimate business and operational purposes, including:
              </p>

              <ul>
                <li>Responding to enquiries and requests for demonstrations.</li>
                <li>Providing and improving our products and services.</li>
                <li>Understanding how visitors use our website.</li>
                <li>Communicating with customers and prospective customers.</li>
                <li>Providing technical and customer support.</li>
                <li>Maintaining security and preventing misuse.</li>
                <li>Improving website performance and user experience.</li>
                <li>Meeting applicable legal and regulatory obligations.</li>
              </ul>

            </PolicySection>


            {/* 3 */}

            <PolicySection
              id="qrbuddy-platform"
              title="3. Qrbuddy Platform Data"
            >

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">

                <div className="flex gap-3">

                  <Database className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />

                  <p>
                    Qrbuddy is designed to support operational workflows for
                    hospitals and healthcare organisations. Depending on the
                    configuration and use of the platform, customers may
                    process operational information such as requests,
                    assignments, tasks, workflow records, audit information,
                    assets, SOP-related information, feedback and compliance
                    records.
                  </p>

                </div>

              </div>

              <p>
                Customers remain responsible for determining what information
                is entered into the platform and for ensuring that their use
                of the platform complies with applicable laws, regulations,
                internal policies and contractual requirements.
              </p>

              <p>
                Where Intellisia Technologies processes information on behalf
                of a customer, the processing relationship may also be
                governed by applicable contractual terms or a separate data
                processing agreement.
              </p>

              <p className="font-semibold text-slate-700">
                Qrbuddy should not be used to process information in a manner
                that is prohibited by the customer's agreement with Intellisia
                Technologies or applicable law.
              </p>

            </PolicySection>


            {/* 4 */}

            <PolicySection
              id="cookies"
              title="4. Cookies and Analytics"
            >

              <div className="flex gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">

                <Cookie className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />

                <div>

                  <p>
                    Our website may use cookies, analytics technologies and
                    similar tools to understand website usage, maintain
                    functionality, measure performance and improve the visitor
                    experience.
                  </p>

                  <p className="mt-4">
                    We may use services such as Google Analytics or similar
                    analytics platforms to understand website traffic and
                    engagement. These services may collect information such as
                    pages viewed, interactions, device information and
                    approximate geographic information.
                  </p>

                </div>

              </div>

              <p>
                You can control or restrict cookies through your browser
                settings. Some website functionality may be affected when
                certain cookies are disabled.
              </p>

            </PolicySection>


            {/* 5 */}

            <PolicySection
              id="data-sharing"
              title="5. Data Sharing and Disclosure"
            >

              <p>
                We do not sell personal information as part of our ordinary
                business operations.
              </p>

              <p>
                Information may be shared where reasonably necessary with:
              </p>

              <ul>
                <li>
                  Service providers that help us operate our website,
                  infrastructure or business.
                </li>
                <li>
                  Analytics and technology providers.
                </li>
                <li>
                  Professional advisers where necessary.
                </li>
                <li>
                  Government authorities or regulators where legally required.
                </li>
                <li>
                  Other parties where disclosure is necessary to protect our
                  rights, security or property.
                </li>
              </ul>

              <p>
                Where appropriate, we seek to ensure that third-party service
                providers handle information only for authorised purposes and
                maintain appropriate safeguards.
              </p>

            </PolicySection>


            {/* 6 */}

            <PolicySection
              id="data-security"
              title="6. Data Security"
            >

              <div className="grid gap-4 sm:grid-cols-2">

                <SecurityCard
                  icon={Lock}
                  title="Access controls"
                  text="Access to systems and information is restricted based on operational requirements."
                />

                <SecurityCard
                  icon={ShieldCheck}
                  title="Security practices"
                  text="We use reasonable technical and organisational safeguards appropriate to the nature of the information."
                />

              </div>

              <p>
                No method of transmission or electronic storage can be
                guaranteed to be completely secure. While we take reasonable
                steps to protect information, we cannot guarantee absolute
                security.
              </p>

            </PolicySection>


            {/* 7 */}

            <PolicySection
              id="data-retention"
              title="7. Data Retention"
            >

              <p>
                We retain information only for as long as reasonably necessary
                for the purposes described in this Privacy Policy, to provide
                our services, maintain business records, resolve disputes,
                enforce agreements and comply with legal obligations.
              </p>

              <p>
                Retention periods may vary depending on the type of
                information, the purpose for which it was collected and
                applicable contractual or legal requirements.
              </p>

            </PolicySection>


            {/* 8 */}

            <PolicySection
              id="your-rights"
              title="8. Your Rights and Choices"
            >

              <p>
                Depending on your location and applicable law, you may have
                rights relating to your personal information, including the
                right to:
              </p>

              <ul>
                <li>Request access to personal information we hold about you.</li>
                <li>Request correction of inaccurate information.</li>
                <li>Request deletion where legally applicable.</li>
                <li>Object to or restrict certain processing.</li>
                <li>Withdraw consent where processing relies on consent.</li>
                <li>Request information about how your data is processed.</li>
              </ul>

              <p>
                To exercise an applicable right, please contact us using the
                information provided below. We may need to verify your
                identity before processing certain requests.
              </p>

            </PolicySection>


            {/* 9 */}

            <PolicySection
              id="third-party-links"
              title="9. Third-Party Websites and Services"
            >

              <p>
                Our website may contain links to third-party websites,
                platforms or services. Those third parties operate
                independently and have their own privacy policies and terms.
              </p>

              <p>
                We are not responsible for the privacy practices, security or
                content of third-party websites. We encourage you to review
                their policies before providing information to them.
              </p>

            </PolicySection>


            {/* 10 */}

            <PolicySection
              id="children"
              title="10. Children's Privacy"
            >

              <p>
                Our website and business services are intended for
                organisations and professional users. They are not directed
                toward children.
              </p>

              <p>
                We do not knowingly collect personal information from children
                through our website.
              </p>

            </PolicySection>


            {/* 11 */}

            <PolicySection
              id="international-transfers"
              title="11. International Data Transfers"
            >

              <p>
                Depending on the services and infrastructure used, information
                may be processed or stored in countries other than the country
                where you are located.
              </p>

              <p>
                Where information is transferred across jurisdictions, we seek
                to use appropriate safeguards and contractual or legal
                mechanisms where required by applicable law.
              </p>

            </PolicySection>


            {/* 12 */}

            <PolicySection
              id="policy-changes"
              title="12. Changes to This Privacy Policy"
            >

              <p>
                We may update this Privacy Policy from time to time to reflect
                changes in our services, technology, business practices or
                legal requirements.
              </p>

              <p>
                When we make changes, we will update the “Last updated” date at
                the beginning of this page. We encourage you to periodically
                review this Privacy Policy.
              </p>

            </PolicySection>


            {/* 13 */}

            <PolicySection
              id="contact"
              title="13. Contact Us"
            >

              <div className="rounded-2xl border border-slate-200 bg-[#f8fafc] p-6">

                <div className="flex gap-4">

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <Mail className="h-5 w-5" />
                  </div>

                  <div>

                    <h3 className="text-base font-extrabold text-[#0b1b2b]">
                      Privacy questions?
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      If you have questions about this Privacy Policy or how
                      Intellisia Technologies handles information, please
                      contact us.
                    </p>

                    {/* Replace with your actual privacy email */}

                    <a
                      href="mailto:info@https://resources.qrbuddy.in"
                      className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-blue-600 hover:text-blue-700"
                    >
                      info@https://resources.qrbuddy.in
                      <ArrowRight className="h-4 w-4" />
                    </a>

                  </div>

                </div>

              </div>

            </PolicySection>


            {/* DISCLAIMER */}

            <div className="mt-12 border-t border-slate-200 pt-8">

              <p className="text-xs leading-6 text-slate-400">
                This Privacy Policy is provided for informational purposes and
                should be reviewed and adapted by qualified legal counsel to
                ensure that it accurately reflects Intellisia Technologies'
                business, services, contractual arrangements and applicable
                privacy laws.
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

      <div className="policy-content mt-5 space-y-5 text-sm leading-7 text-slate-600">

        {children}

      </div>

    </section>
  );
}


/* ================================================================
   SECURITY CARD
   ================================================================ */

function SecurityCard({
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