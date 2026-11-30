
import Link from "next/link";
import Image from "next/image";
import {
  Linkedin,
  Mail,
  MapPin,
  Phone,
  ArrowRight,
  ArrowUpRight,
  MoveRight,
  Sparkles,
  Globe2,
} from "lucide-react";

export function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-[#080b19] text-white">

      {/* BACKGROUND ATMOSPHERE */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-40 top-0 h-[500px] w-[500px] rounded-full bg-[#7652ff]/[0.13] blur-[140px]" />
        <div className="absolute -right-40 top-40 h-[550px] w-[550px] rounded-full bg-[#155dfc]/[0.09] blur-[150px]" />
        <div className="absolute bottom-0 left-1/3 h-[300px] w-[500px] rounded-full bg-[#7652ff]/[0.06] blur-[130px]" />

        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "radial-gradient(#ffffff 0.7px, transparent 0.7px)",
            backgroundSize: "25px 25px",
          }}
        />
      </div>

      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">

        

        {/* MAIN FOOTER */}
        <div className="grid gap-12 border-b border-white/[0.09] py-16 lg:grid-cols-[1.45fr_repeat(4,1fr)] lg:gap-10 lg:py-20">

          {/* BRAND COLUMN */}
          <div className="max-w-[340px]">

            <Link
              href="/"
              className="group inline-flex items-center gap-3"
            >
              
                <Image
                  src= "/white logo.png"
                  alt="QrBuddy logo"
                  width={160}
                  height={35}
                  className="object-contain"
                />
              

              
            </Link>

            <p className="mt-6 text-[13px] leading-[1.6] text-slate-400">
              Qrbuddy helps organisations streamline operations, simplify workflows and improve accountability through one connected platform. From helpdesk and asset management to audits and compliance, bring every process together with greater visibility and control.
            </p>

            {/* QRBUDDY BRAND LINK */}
            

            {/* SOCIAL LINKS */}
            <div className="mt-7 flex items-center gap-2">

              <a
                href="#"
                aria-label="Intellisia Technologies on LinkedIn"
                target="_blank"
                rel="noopener noreferrer"
                className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.035] text-slate-400 transition-all duration-300 hover:-translate-y-1 hover:border-[#7652ff]/50 hover:bg-[#7652ff]/15 hover:text-white"
              >
                <Linkedin size={16} />
              </a>

              <a
                href="mailto:info@https://resources.qrbuddy.in"
                aria-label="Email Intellisia Technologies"
                className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.035] text-slate-400 transition-all duration-300 hover:-translate-y-1 hover:border-[#7652ff]/50 hover:bg-[#7652ff]/15 hover:text-white"
              >
                <Mail size={16} />
              </a>

            </div>
          </div>

          {/* COMPANY */}
          <FooterColumn title="Company">
            <FooterLink href="/about-us">About Us</FooterLink>
            <FooterLink href="/operational-excellence">Operational Excellence</FooterLink>
            <FooterLink href="/contact">Contact Us</FooterLink>
            <FooterLink href="/contact">Request a Walkthrough</FooterLink>
          </FooterColumn>

          {/* QRBUDDY */}
          <FooterColumn title="Qrbuddy Platform">
            <FooterLink href="/#modules">Platform Overview</FooterLink>
            <FooterLink href="/#modules">All Modules</FooterLink>
            <FooterLink href="/modules/helpdesk">Helpdesk Management</FooterLink>
            <FooterLink href="/modules/asset-management">Asset Management</FooterLink>
            <FooterLink href="/modules/compliance-management">Compliance Management</FooterLink>
            <FooterLink href="/modules/audit-management">Audit Management</FooterLink>
          </FooterColumn>

          {/* SOLUTIONS */}
          <FooterColumn title="Solutions">
            <FooterLink href="/hospital-operations">Healthcare Operations</FooterLink>
            <FooterLink href="/#use-cases">Use Cases</FooterLink>
            <FooterLink href="/modules/checklist-management">Workflow & Checklists</FooterLink>
            <FooterLink href="/modules/feedback-management">Feedback Management</FooterLink>
            <FooterLink href="/modules/order-management">Order Management</FooterLink>
          </FooterColumn>

          {/* RESOURCES + CONTACT */}
          <div>

            <FooterColumn title="Resources">
              <FooterLink href="/blog">Blog</FooterLink>
              <FooterLink href="/faq">Frequently Asked Questions</FooterLink>
            </FooterColumn>

            {/* CONTACT DETAILS */}
            <div className="mt-9 border-t border-white/10 pt-6">

              <h3 className="mb-5 text-[12px] font-extrabold uppercase tracking-[0.15em] text-white">
                Get in touch
              </h3>

              <div className="space-y-4">

                <a
                  href="mailto:info@https://resources.qrbuddy.in"
                  className="group flex items-start gap-3 text-[11px] leading-5 text-slate-400 transition hover:text-white"
                >
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-white/10 bg-white/[0.035] text-[#9d8aff] transition group-hover:border-[#7652ff]/40 group-hover:bg-[#7652ff]/15">
                    <Mail size={14} />
                  </span>
                  <span className="break-all pt-1">
                    info@https://resources.qrbuddy.in
                  </span>
                </a>

                <a
                  href="tel:+917210000700"
                  className="group flex items-start gap-3 text-[11px] leading-5 text-slate-400 transition hover:text-white"
                >
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-white/10 bg-white/[0.035] text-[#9d8aff] transition group-hover:border-[#7652ff]/40 group-hover:bg-[#7652ff]/15">
                    <Phone size={14} />
                  </span>
                  <span className="pt-1">
                    +91 72100 00700
                  </span>
                </a>

                <div className="flex items-start gap-3 text-[11px] leading-5 text-slate-400">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-white/10 bg-white/[0.035] text-[#9d8aff]">
                    <MapPin size={14} />
                  </span>
                  <span className="pt-1">
                    India
                  </span>
                </div>

              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="flex flex-col gap-6 py-7 sm:flex-row sm:items-center sm:justify-between">

          <div className="flex flex-col gap-1">
            <p className="text-[11px] font-medium text-slate-400">
              © {new Date().getFullYear()} Intellisia Technologies.
              All rights reserved.
            </p>

            <p className="text-[10px] text-slate-600">
              Powered by innovation. Built for better operations.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">

            <Link
              href="/privacy-policy"
              className="text-[10px] font-medium text-slate-500 transition hover:text-white"
            >
              Privacy Policy
            </Link>

            <Link
              href="/terms-conditions"
              className="text-[10px] font-medium text-slate-500 transition hover:text-white"
            >
              Terms & Conditions
            </Link>

            <Link
              href="/contact"
              className="group inline-flex items-center gap-1.5 text-[10px] font-bold text-[#a995ff] transition hover:text-white"
            >
              Let's talk
              <MoveRight
                size={13}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>

          </div>
        </div>

      </div>
    </footer>
  );
}

/* FOOTER COLUMN */

function FooterColumn({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h3 className="text-[14px] font-bold uppercase text-white">
        {title}
      </h3>

      <div className="mt-6 flex flex-col gap-4">
        {children}
      </div>
    </div>
  );
}

/* FOOTER LINK */

function FooterLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="group flex w-fit items-center gap-1.5 text-[13px] font-medium text-slate-400 transition-all duration-300 hover:translate-x-1 hover:text-white"
    >
      <span>{children}</span>
      <ArrowUpRight
        size={11}
        className="opacity-0 transition-all duration-300 group-hover:opacity-60"
      />
    </Link>
  );
}
