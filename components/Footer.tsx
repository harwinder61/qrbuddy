import Link from "next/link";
import {
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import Image from "next/image";

export function Footer() {
  return (
    <footer className="bg-[#071525] text-white">

      {/* Main Footer */}
      <div className="mx-auto max-w-[1180px] px-5 py-14 sm:px-8 lg:px-0 lg:py-16">

        <div className="grid gap-12 lg:grid-cols-[1.5fr_repeat(4,1fr)]">

          {/* Brand */}
          <div className="max-w-sm">

            <Link
              href="/"
              className="inline-flex items-center gap-3"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white">
                <Image
                  src="/logo.png"
                  alt="Intellisia Technologies Logo"
                  width={32}
                  height={32}
                />
              </div>

              <div>
                <div className="text-[18px] font-extrabold tracking-[-0.02em]">
                  Intellisia
                </div>

                <div className="text-[9px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                  Technologies
                </div>
              </div>
            </Link>

            <p className="mt-5 text-sm leading-6 text-slate-400">
              Intellisia Technologies builds digital solutions that help
              organizations simplify operations, connect workflows and
              improve accountability, visibility and performance.
            </p>

            {/* Trust */}
            <div className="mt-6 flex flex-wrap gap-2">
              <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[10px] font-semibold text-slate-400">
                Workflow-driven
              </span>

              <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[10px] font-semibold text-slate-400">
                Data-driven
              </span>

              <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[10px] font-semibold text-slate-400">
                Scalable
              </span>
            </div>

            {/* Social */}
            <div className="mt-7 flex items-center gap-2">

              <a
                href="#"
                aria-label="Intellisia Technologies on LinkedIn"
                target="_blank"
                rel="noopener noreferrer"
                className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 text-slate-400 transition hover:border-blue-500/40 hover:bg-blue-500/10 hover:text-blue-400"
              >
                <Linkedin size={15} />
              </a>

              <a
                href="mailto:info@intellisiatechnologies.com"
                aria-label="Email Intellisia Technologies"
                className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 text-slate-400 transition hover:border-blue-500/40 hover:bg-blue-500/10 hover:text-blue-400"
              >
                <Mail size={15} />
              </a>

            </div>
          </div>

          {/* Company */}
          <FooterColumn title="Company">

            <FooterLink href="/about-us">
              About Us
            </FooterLink>

            <FooterLink href="/operational-excellence">
              Operational Excellence
            </FooterLink>

            <FooterLink href="/contact">
              Contact Us
            </FooterLink>

            <FooterLink href="/contact">
              Request a Walkthrough
            </FooterLink>

          </FooterColumn>

          {/* Qrbuddy */}
          <FooterColumn title="Qrbuddy">

            <FooterLink href="/qrbuddy">
              Qrbuddy Overview
            </FooterLink>

            <FooterLink href="/#modules">
              All Modules
            </FooterLink>

            <FooterLink href="/modules/helpdesk">
              Helpdesk Management
            </FooterLink>

            <FooterLink href="/modules/asset-management">
              Asset Management
            </FooterLink>

            <FooterLink href="/modules/compliance-management">
              Compliance Management
            </FooterLink>

            <FooterLink href="/modules/audit-management">
              Audit Management
            </FooterLink>

          </FooterColumn>

          {/* Solutions */}
          <FooterColumn title="Solutions">

            <FooterLink href="/hospital-operations">
              Healthcare Operations
            </FooterLink>

            <FooterLink href="/#use-cases">
              Use Cases
            </FooterLink>

            <FooterLink href="/modules/checklist-management">
              Workflow & Checklists
            </FooterLink>

            <FooterLink href="/modules/feedback-management">
              Feedback Management
            </FooterLink>

            <FooterLink href="/modules/order-management">
              Order Management
            </FooterLink>

          </FooterColumn>

          {/* Resources */}
          <FooterColumn title="Resources">

            <FooterLink href="/blog">
              Blog
            </FooterLink>

            <FooterLink href="/faq">
              FAQ
            </FooterLink>

         

            {/* Contact */}
            <div className="mt-5 space-y-3 border-t border-white/10 pt-5">

              <a
                href="mailto:info@intellisiatechnologies.com"
                className="flex items-start gap-2 text-[11px] leading-5 text-slate-400 transition hover:text-white"
              >
                <Mail
                  size={14}
                  className="mt-0.5 shrink-0 text-blue-400"
                />

                <span>
                  info@intellisiatechnologies.com
                </span>
              </a>

              <a
                href="tel:+917210000700"
                className="flex items-start gap-2 text-[11px] leading-5 text-slate-400 transition hover:text-white"
              >
                <Phone
                  size={14}
                  className="mt-0.5 shrink-0 text-blue-400"
                />

                <span>
                  +91 72100 00700
                </span>
              </a>

            </div>

          </FooterColumn>

        </div>

        {/* Bottom */}
        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-6 text-[11px] text-slate-500 sm:flex-row sm:items-center sm:justify-between">

          <p>
            © {new Date().getFullYear()} Intellisia Technologies.
            All rights reserved.
          </p>

          <div className="flex flex-wrap gap-5">

            <Link
              href="/privacy-policy"
              className="transition hover:text-white"
            >
              Privacy Policy
            </Link>

            <Link
              href="/terms-conditions"
              className="transition hover:text-white"
            >
              Terms & Conditions
            </Link>

          </div>

        </div>

      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-white">
        {title}
      </h3>

      <div className="mt-5 flex flex-col gap-3">
        {children}
      </div>
    </div>
  );
}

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
      className="w-fit text-[12px] font-medium text-slate-400 transition hover:translate-x-0.5 hover:text-white"
    >
      {children}
    </Link>
  );
}