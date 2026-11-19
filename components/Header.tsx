"use client";

import Link from "next/link";
import { APP_URL } from "@/lib/site";
import { useState } from "react";
import {
  ChevronDown,
  Menu,
  X,
  ArrowRight,
  Building2,
  Layers3,
  BookOpen,
  Factory,
  Hotel,
  GraduationCap,
  BriefcaseBusiness,
  Boxes,
  ClipboardCheck,
  Wrench,
} from "lucide-react";
import Image from "next/image";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeMobile = () => setMobileOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] max-w-[1280px] items-center px-4 md:px-6 xl:px-0">

        {/* =========================================================
            LOGO
        ========================================================= */}
        <Link
          href="/"
          className="flex shrink-0 items-center gap-3"
          aria-label="Qrbuddy home"
        >
          <div className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl bg-slate-50">
            <Image
              src="/logo.png"
              alt="Qrbuddy Logo"
              width={32}
              height={32}
              priority
            />
          </div>

          <div>
            <div className="text-[17px] font-extrabold tracking-[-0.02em] text-slate-900">
              Qrbuddy
            </div>

            <div className="text-[9px] font-medium uppercase tracking-[0.12em] text-slate-400">
              By Intellisia
            </div>
          </div>
        </Link>

        {/* =========================================================
            DESKTOP NAVIGATION
        ========================================================= */}
        <nav className="ml-auto hidden items-center gap-0.5 lg:flex">

          {/* =====================================================
              SOLUTIONS
          ===================================================== */}
          <div className="group relative">
            <button
              type="button"
              className="flex items-center gap-1 rounded-lg px-3 py-2.5 text-[13px] font-semibold text-slate-600 transition hover:bg-slate-50 hover:text-blue-600"
            >
              Solutions
              <ChevronDown className="h-3.5 w-3.5 transition-transform duration-200 group-hover:rotate-180" />
            </button>

            <div className="invisible absolute left-1/2 top-full mt-2 w-[285px] -translate-x-1/2 translate-y-2 rounded-2xl border border-slate-200 bg-white p-2 opacity-0 shadow-[0_20px_50px_rgba(15,23,42,0.12)] transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">

              <Link
                href="/operational-excellence"
                className="flex gap-3 rounded-xl p-3 transition hover:bg-slate-50"
              >
                <Layers3 className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />

                <div>
                  <div className="text-[13px] font-bold text-slate-800">
                    Operational Excellence
                  </div>

                  <div className="mt-1 text-[11px] leading-5 text-slate-500">
                    Improve accountability, visibility and execution.
                  </div>
                </div>
              </Link>

              <Link
                href="/solutions/service-operations"
                className="flex gap-3 rounded-xl p-3 transition hover:bg-slate-50"
              >
                <ClipboardCheck className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />

                <div>
                  <div className="text-[13px] font-bold text-slate-800">
                    Service Operations
                  </div>

                  <div className="mt-1 text-[11px] leading-5 text-slate-500">
                    Manage requests, tasks, SLAs and service delivery.
                  </div>
                </div>
              </Link>

              <Link
                href="/solutions/facility-management"
                className="flex gap-3 rounded-xl p-3 transition hover:bg-slate-50"
              >
                <Wrench className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />

                <div>
                  <div className="text-[13px] font-bold text-slate-800">
                    Facility Management
                  </div>

                  <div className="mt-1 text-[11px] leading-5 text-slate-500">
                    Coordinate facilities, maintenance, assets and vendors.
                  </div>
                </div>
              </Link>

              <Link
                href="/solutions/compliance"
                className="flex gap-3 rounded-xl p-3 transition hover:bg-slate-50"
              >
                <ClipboardCheck className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />

                <div>
                  <div className="text-[13px] font-bold text-slate-800">
                    Compliance & Audits
                  </div>

                  <div className="mt-1 text-[11px] leading-5 text-slate-500">
                    Manage audits, evidence, deadlines and corrective actions.
                  </div>
                </div>
              </Link>
            </div>
          </div>

          {/* =====================================================
              MODULES
          ===================================================== */}
          <div className="group relative">
            <button
              type="button"
              className="flex items-center gap-1 rounded-lg px-3 py-2.5 text-[13px] font-semibold text-slate-600 transition hover:bg-slate-50 hover:text-blue-600"
            >
              Modules
              <ChevronDown className="h-3.5 w-3.5 transition-transform duration-200 group-hover:rotate-180" />
            </button>

            <div className="invisible absolute left-1/2 top-full mt-2 w-[285px] -translate-x-1/2 translate-y-2 rounded-2xl border border-slate-200 bg-white p-2 opacity-0 shadow-[0_20px_50px_rgba(15,23,42,0.12)] transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">

              <Link
                href="/qrbuddy"
                className="flex gap-3 rounded-xl p-3 transition hover:bg-slate-50"
              >
                <Boxes className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />

                <div>
                  <div className="text-[13px] font-bold text-slate-800">
                    All Modules
                  </div>

                  <div className="mt-1 text-[11px] leading-5 text-slate-500">
                    Explore the complete Qrbuddy platform.
                  </div>
                </div>
              </Link>

              <Link
                href="/modules/helpdesk"
                className="flex gap-3 rounded-xl p-3 transition hover:bg-slate-50"
              >
                <ClipboardCheck className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />

                <div>
                  <div className="text-[13px] font-bold text-slate-800">
                    Helpdesk Management
                  </div>

                  <div className="mt-1 text-[11px] leading-5 text-slate-500">
                    Capture, assign and track operational requests.
                  </div>
                </div>
              </Link>

              <Link
                href="/modules/checklist-management"
                className="flex gap-3 rounded-xl p-3 transition hover:bg-slate-50"
              >
                <ClipboardCheck className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />

                <div>
                  <div className="text-[13px] font-bold text-slate-800">
                    Checklist Management
                  </div>

                  <div className="mt-1 text-[11px] leading-5 text-slate-500">
                    Turn SOPs and recurring processes into workflows.
                  </div>
                </div>
              </Link>

              <Link
                href="/modules/asset-management"
                className="flex gap-3 rounded-xl p-3 transition hover:bg-slate-50"
              >
                <Boxes className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />

                <div>
                  <div className="text-[13px] font-bold text-slate-800">
                    Asset Management
                  </div>

                  <div className="mt-1 text-[11px] leading-5 text-slate-500">
                    Track assets, maintenance and lifecycle activity.
                  </div>
                </div>
              </Link>

              <Link
                href="/qrbuddy#modules"
                className="mt-1 block rounded-xl px-3 py-2 text-center text-[12px] font-bold text-blue-600 transition hover:bg-blue-50"
              >
                View all modules →
              </Link>
            </div>
          </div>

          {/* =====================================================
              INDUSTRIES
          ===================================================== */}
          <div className="group relative">
            <button
              type="button"
              className="flex items-center gap-1 rounded-lg px-3 py-2.5 text-[13px] font-semibold text-slate-600 transition hover:bg-slate-50 hover:text-blue-600"
            >
              Industries
              <ChevronDown className="h-3.5 w-3.5 transition-transform duration-200 group-hover:rotate-180" />
            </button>

            <div className="invisible absolute left-1/2 top-full mt-2 w-[520px] -translate-x-1/2 translate-y-2 rounded-2xl border border-slate-200 bg-white p-3 opacity-0 shadow-[0_20px_50px_rgba(15,23,42,0.12)] transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">

              <div className="grid grid-cols-2 gap-1">

                <Link
                  href="/industries/healthcare"
                  className="flex gap-3 rounded-xl p-3 transition hover:bg-slate-50"
                >
                  <Building2 className="h-5 w-5 shrink-0 text-blue-600" />
                  <div>
                    <div className="text-[13px] font-bold text-slate-800">
                      Healthcare
                    </div>
                    <div className="mt-1 text-[11px] text-slate-500">
                      Operational workflows for healthcare organizations.
                    </div>
                  </div>
                </Link>

                <Link
                  href="/industries/hospitality"
                  className="flex gap-3 rounded-xl p-3 transition hover:bg-slate-50"
                >
                  <Hotel className="h-5 w-5 shrink-0 text-blue-600" />
                  <div>
                    <div className="text-[13px] font-bold text-slate-800">
                      Hospitality
                    </div>
                    <div className="mt-1 text-[11px] text-slate-500">
                      Coordinate service, facilities and guest operations.
                    </div>
                  </div>
                </Link>

                <Link
                  href="/industries/manufacturing"
                  className="flex gap-3 rounded-xl p-3 transition hover:bg-slate-50"
                >
                  <Factory className="h-5 w-5 shrink-0 text-blue-600" />
                  <div>
                    <div className="text-[13px] font-bold text-slate-800">
                      Manufacturing
                    </div>
                    <div className="mt-1 text-[11px] text-slate-500">
                      Manage assets, maintenance and operational workflows.
                    </div>
                  </div>
                </Link>

                <Link
                  href="/industries/education"
                  className="flex gap-3 rounded-xl p-3 transition hover:bg-slate-50"
                >
                  <GraduationCap className="h-5 w-5 shrink-0 text-blue-600" />
                  <div>
                    <div className="text-[13px] font-bold text-slate-800">
                      Education
                    </div>
                    <div className="mt-1 text-[11px] text-slate-500">
                      Manage campus services, facilities and administration.
                    </div>
                  </div>
                </Link>

                <Link
                  href="/industries/facilities-management"
                  className="flex gap-3 rounded-xl p-3 transition hover:bg-slate-50"
                >
                  <Wrench className="h-5 w-5 shrink-0 text-blue-600" />
                  <div>
                    <div className="text-[13px] font-bold text-slate-800">
                      Facilities Management
                    </div>
                    <div className="mt-1 text-[11px] text-slate-500">
                      Connect service requests, assets and maintenance.
                    </div>
                  </div>
                </Link>

                <Link
                  href="/industries/real-estate"
                  className="flex gap-3 rounded-xl p-3 transition hover:bg-slate-50"
                >
                  <Building2 className="h-5 w-5 shrink-0 text-blue-600" />
                  <div>
                    <div className="text-[13px] font-bold text-slate-800">
                      Real Estate
                    </div>
                    <div className="mt-1 text-[11px] text-slate-500">
                      Manage properties, tenants and service operations.
                    </div>
                  </div>
                </Link>

                <Link
                  href="/industries/corporate"
                  className="flex gap-3 rounded-xl p-3 transition hover:bg-slate-50"
                >
                  <BriefcaseBusiness className="h-5 w-5 shrink-0 text-blue-600" />
                  <div>
                    <div className="text-[13px] font-bold text-slate-800">
                      Corporate
                    </div>
                    <div className="mt-1 text-[11px] text-slate-500">
                      Bring workplace and support operations together.
                    </div>
                  </div>
                </Link>

                <Link
                  href="/industries/retail"
                  className="flex gap-3 rounded-xl p-3 transition hover:bg-slate-50"
                >
                  <Boxes className="h-5 w-5 shrink-0 text-blue-600" />
                  <div>
                    <div className="text-[13px] font-bold text-slate-800">
                      Retail
                    </div>
                    <div className="mt-1 text-[11px] text-slate-500">
                      Coordinate store operations across locations.
                    </div>
                  </div>
                </Link>
              </div>

              <Link
                href="/industries"
                className="mt-2 block rounded-xl bg-slate-50 px-3 py-2.5 text-center text-[12px] font-bold text-blue-600 transition hover:bg-blue-50"
              >
                Explore all industries →
              </Link>
            </div>
          </div>

          {/* =====================================================
              RESOURCES
          ===================================================== */}
          <div className="group relative">
            <button
              type="button"
              className="flex items-center gap-1 rounded-lg px-3 py-2.5 text-[13px] font-semibold text-slate-600 transition hover:bg-slate-50 hover:text-blue-600"
            >
              Resources
              <ChevronDown className="h-3.5 w-3.5 transition-transform duration-200 group-hover:rotate-180" />
            </button>

            <div className="invisible absolute right-0 top-full mt-2 w-[250px] translate-y-2 rounded-2xl border border-slate-200 bg-white p-2 opacity-0 shadow-[0_20px_50px_rgba(15,23,42,0.12)] transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">

              <Link
                href="/blog"
                className="flex gap-3 rounded-xl p-3 transition hover:bg-slate-50"
              >
                <BookOpen className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />

                <div>
                  <div className="text-[13px] font-bold text-slate-800">
                    Blog
                  </div>

                  <div className="mt-1 text-[11px] leading-5 text-slate-500">
                    Insights on operations, workflows and execution.
                  </div>
                </div>
              </Link>

              <Link
                href="/faq"
                className="flex gap-3 rounded-xl p-3 transition hover:bg-slate-50"
              >
                <BookOpen className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />

                <div>
                  <div className="text-[13px] font-bold text-slate-800">
                    FAQs
                  </div>

                  <div className="mt-1 text-[11px] leading-5 text-slate-500">
                    Find answers about Qrbuddy and its capabilities.
                  </div>
                </div>
              </Link>

              <Link
                href="/contact"
                className="flex gap-3 rounded-xl p-3 transition hover:bg-slate-50"
              >
                <ArrowRight className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />

                <div>
                  <div className="text-[13px] font-bold text-slate-800">
                    Contact Us
                  </div>

                  <div className="mt-1 text-[11px] leading-5 text-slate-500">
                    Talk to our team about your operations.
                  </div>
                </div>
              </Link>
            </div>
          </div>

          {/* =====================================================
              ABOUT
          ===================================================== */}
          <Link
            href="/about-us"
            className="rounded-lg px-3 py-2.5 text-[13px] font-semibold text-slate-600 transition hover:bg-slate-50 hover:text-blue-600"
          >
            About
          </Link>

          {/* =====================================================
              FAQ
          ===================================================== */}
          <Link
            href="/faq"
            className="rounded-lg px-3 py-2.5 text-[13px] font-semibold text-slate-600 transition hover:bg-slate-50 hover:text-blue-600"
          >
            FAQ
          </Link>
        </nav>

        {/* =========================================================
            DESKTOP LOGIN
        ========================================================= */}
        <div className="ml-3 hidden items-center border-l border-slate-200 pl-3 xl:flex">
          <Link
            href={`${APP_URL}/login?redirect=/admin/e-ticket/`}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg px-3 py-2.5 text-[13px] font-semibold text-blue-600 transition hover:bg-slate-50"
          >
            Login
          </Link>
        </div>

        {/* =========================================================
            DESKTOP CTA
        ========================================================= */}
        <div className="ml-3 hidden lg:block">
          <Link
            href="/contact"
            className="group flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-[13px] font-bold text-white shadow-[0_8px_24px_rgba(37,99,235,0.22)] transition hover:bg-blue-700 hover:shadow-[0_10px_28px_rgba(37,99,235,0.30)]"
          >
            Request a walkthrough
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        {/* =========================================================
            MOBILE ACTIONS
        ========================================================= */}
        <div className="ml-auto flex items-center gap-2 lg:hidden">

          <Link
            href={`${APP_URL}/login?redirect=/admin/e-ticket/`}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg px-3 py-2 text-sm font-semibold text-blue-600 transition hover:bg-slate-50"
          >
            Login
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 text-slate-700 transition hover:bg-slate-50"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* ===========================================================
          MOBILE NAVIGATION
      =========================================================== */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white lg:hidden">
          <nav className="max-h-[calc(100vh-76px)] overflow-y-auto px-5 py-4">

            {/* Solutions */}
            <details className="group border-b border-slate-100">
              <summary className="flex cursor-pointer list-none items-center justify-between py-3.5 text-sm font-semibold text-slate-700">
                Solutions
                <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" />
              </summary>

              <div className="pb-3 pl-2">

                <Link
                  href="/operational-excellence"
                  onClick={closeMobile}
                  className="flex gap-3 rounded-xl px-3 py-3 transition hover:bg-slate-50"
                >
                  <Layers3 className="h-5 w-5 shrink-0 text-blue-600" />

                  <div>
                    <div className="text-sm font-bold text-slate-800">
                      Operational Excellence
                    </div>
                    <div className="mt-1 text-xs leading-5 text-slate-500">
                      Improve accountability, visibility and execution.
                    </div>
                  </div>
                </Link>

                <Link
                  href="/solutions/service-operations"
                  onClick={closeMobile}
                  className="flex gap-3 rounded-xl px-3 py-3"
                >
                  <ClipboardCheck className="h-5 w-5 shrink-0 text-blue-600" />

                  <div>
                    <div className="text-sm font-bold text-slate-800">
                      Service Operations
                    </div>
                    <div className="mt-1 text-xs leading-5 text-slate-500">
                      Manage requests, tasks and SLAs.
                    </div>
                  </div>
                </Link>

                <Link
                  href="/solutions/facility-management"
                  onClick={closeMobile}
                  className="flex gap-3 rounded-xl px-3 py-3"
                >
                  <Wrench className="h-5 w-5 shrink-0 text-blue-600" />

                  <div>
                    <div className="text-sm font-bold text-slate-800">
                      Facility Management
                    </div>
                    <div className="mt-1 text-xs leading-5 text-slate-500">
                      Coordinate facilities, maintenance and assets.
                    </div>
                  </div>
                </Link>

                <Link
                  href="/solutions/compliance"
                  onClick={closeMobile}
                  className="flex gap-3 rounded-xl px-3 py-3"
                >
                  <ClipboardCheck className="h-5 w-5 shrink-0 text-blue-600" />

                  <div>
                    <div className="text-sm font-bold text-slate-800">
                      Compliance & Audits
                    </div>
                    <div className="mt-1 text-xs leading-5 text-slate-500">
                      Track audits, evidence and corrective actions.
                    </div>
                  </div>
                </Link>
              </div>
            </details>

            {/* Modules */}
            <Link
              href="/qrbuddy"
              onClick={closeMobile}
              className="flex items-center justify-between border-b border-slate-100 py-3.5 text-sm font-semibold text-slate-700"
            >
              Modules
              <span className="text-xs text-slate-400">View all</span>
            </Link>

            {/* Industries */}
            <details className="group border-b border-slate-100">
              <summary className="flex cursor-pointer list-none items-center justify-between py-3.5 text-sm font-semibold text-slate-700">
                Industries
                <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" />
              </summary>

              <div className="grid grid-cols-2 gap-1 pb-3 pl-2">

                <Link
                  href="/industries/healthcare"
                  onClick={closeMobile}
                  className="rounded-xl px-3 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Healthcare
                </Link>

                <Link
                  href="/industries/hospitality"
                  onClick={closeMobile}
                  className="rounded-xl px-3 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Hospitality
                </Link>

                <Link
                  href="/industries/manufacturing"
                  onClick={closeMobile}
                  className="rounded-xl px-3 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Manufacturing
                </Link>

                <Link
                  href="/industries/education"
                  onClick={closeMobile}
                  className="rounded-xl px-3 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Education
                </Link>

                <Link
                  href="/industries/facilities-management"
                  onClick={closeMobile}
                  className="rounded-xl px-3 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Facilities
                </Link>

                <Link
                  href="/industries/real-estate"
                  onClick={closeMobile}
                  className="rounded-xl px-3 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Real Estate
                </Link>

                <Link
                  href="/industries/corporate"
                  onClick={closeMobile}
                  className="rounded-xl px-3 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Corporate
                </Link>

                <Link
                  href="/industries/retail"
                  onClick={closeMobile}
                  className="rounded-xl px-3 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Retail
                </Link>
              </div>
            </details>

            {/* Resources */}
            <details className="group border-b border-slate-100">
              <summary className="flex cursor-pointer list-none items-center justify-between py-3.5 text-sm font-semibold text-slate-700">
                Resources
                <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" />
              </summary>

              <div className="pb-3 pl-2">

                <Link
                  href="/blog"
                  onClick={closeMobile}
                  className="flex gap-3 rounded-xl px-3 py-3"
                >
                  <BookOpen className="h-5 w-5 shrink-0 text-blue-600" />

                  <div>
                    <div className="text-sm font-bold text-slate-800">
                      Blog
                    </div>
                    <div className="mt-1 text-xs text-slate-500">
                      Insights on operations and execution.
                    </div>
                  </div>
                </Link>

                <Link
                  href="/faq"
                  onClick={closeMobile}
                  className="flex gap-3 rounded-xl px-3 py-3"
                >
                  <BookOpen className="h-5 w-5 shrink-0 text-blue-600" />

                  <div>
                    <div className="text-sm font-bold text-slate-800">
                      FAQs
                    </div>
                    <div className="mt-1 text-xs text-slate-500">
                      Answers about Qrbuddy.
                    </div>
                  </div>
                </Link>

                <Link
                  href="/contact"
                  onClick={closeMobile}
                  className="flex gap-3 rounded-xl px-3 py-3"
                >
                  <ArrowRight className="h-5 w-5 shrink-0 text-blue-600" />

                  <div>
                    <div className="text-sm font-bold text-slate-800">
                      Contact Us
                    </div>
                    <div className="mt-1 text-xs text-slate-500">
                      Talk to our team.
                    </div>
                  </div>
                </Link>
              </div>
            </details>

            {/* About */}
            <Link
              href="/about-us"
              onClick={closeMobile}
              className="block border-b border-slate-100 py-3.5 text-sm font-semibold text-slate-700"
            >
              About Us
            </Link>

            {/* FAQ */}
            <Link
              href="/faq"
              onClick={closeMobile}
              className="block border-b border-slate-100 py-3.5 text-sm font-semibold text-slate-700"
            >
              FAQ
            </Link>

            {/* CTA */}
            <Link
              href="/contact"
              onClick={closeMobile}
              className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3.5 text-sm font-bold text-white shadow-[0_8px_24px_rgba(37,99,235,0.20)]"
            >
              Request a walkthrough
              <ArrowRight className="h-4 w-4" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}