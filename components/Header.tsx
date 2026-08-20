"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ChevronDown,
  Menu,
  X,
  ArrowRight,
  Building2,
  Layers3,
  BookOpen,
} from "lucide-react";
import Image from "next/image";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] max-w-[1180px] items-center px-4 md:px-0">
        
        {/* Logo */}
        <Link
          href="/"
          className="flex shrink-0 items-center gap-3"
          aria-label="QRBuddy home"
        >
          <div className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl bg-slate-50">
            <Image
              src="/logo.png"
              alt="QRBuddy Logo"
              width={32}
              height={32}
            />
          </div>

          <div className="block">
            <div className="text-[17px] font-extrabold tracking-[-0.02em] text-slate-900">
              QRBuddy
            </div>

            <div className="text-[9px] font-medium uppercase tracking-[0.12em] text-slate-400">
              By Intellisia
            </div>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="ml-auto hidden items-center gap-1 lg:flex">

          {/* Solutions */}
          <div className="group relative">
            <button
              type="button"
              className="flex items-center gap-1 rounded-lg px-3.5 py-2.5 text-[13px] font-semibold text-slate-600 transition hover:bg-slate-50 hover:text-blue-600"
            >
              Solutions
              <ChevronDown className="h-3.5 w-3.5 transition group-hover:rotate-180" />
            </button>

            <div className="invisible absolute left-1/2 top-full mt-2 w-[260px] -translate-x-1/2 translate-y-2 rounded-2xl border border-slate-200 bg-white p-2 opacity-0 shadow-[0_20px_50px_rgba(15,23,42,0.12)] transition-all group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
              
              <Link
                href="/hospital-operations"
                className="flex gap-3 rounded-xl p-3 transition hover:bg-slate-50"
              >
                <Building2 className="mt-0.5 h-5 w-5 text-blue-600" />

                <div>
                  <div className="text-[13px] font-bold text-slate-800">
                    Hospital Operations
                  </div>

                  <div className="mt-1 text-[11px] leading-5 text-slate-500">
                    Bring operational workflows into one system.
                  </div>
                </div>
              </Link>

              <Link
                href="/operational-excellence"
                className="flex gap-3 rounded-xl p-3 transition hover:bg-slate-50"
              >
                <Layers3 className="mt-0.5 h-5 w-5 text-blue-600" />

                <div>
                  <div className="text-[13px] font-bold text-slate-800">
                    Operational Excellence
                  </div>

                  <div className="mt-1 text-[11px] leading-5 text-slate-500">
                    Improve accountability, visibility and execution.
                  </div>
                </div>
              </Link>
            </div>
          </div>

          {/* Modules */}
          <Link
            href="/#modules"
            className="rounded-lg px-3.5 py-2.5 text-[13px] font-semibold text-slate-600 transition hover:bg-slate-50 hover:text-blue-600"
          >
            Modules
          </Link>

          {/* Use Cases */}
          <Link
            href="/#use-cases"
            className="rounded-lg px-3.5 py-2.5 text-[13px] font-semibold text-slate-600 transition hover:bg-slate-50 hover:text-blue-600"
          >
            Use Cases
          </Link>

          {/* Resources */}
          <div className="group relative">
            <button
              type="button"
              className="flex items-center gap-1 rounded-lg px-3.5 py-2.5 text-[13px] font-semibold text-slate-600 transition hover:bg-slate-50 hover:text-blue-600"
            >
              Resources
              <ChevronDown className="h-3.5 w-3.5 transition group-hover:rotate-180" />
            </button>

            <div className="invisible absolute right-0 top-full mt-2 w-[240px] translate-y-2 rounded-2xl border border-slate-200 bg-white p-2 opacity-0 shadow-[0_20px_50px_rgba(15,23,42,0.12)] transition-all group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
              
              <Link
                href="/blog"
                className="flex gap-3 rounded-xl p-3 transition hover:bg-slate-50"
              >
                <BookOpen className="h-5 w-5 text-blue-600" />

                <div>
                  <div className="text-[13px] font-bold text-slate-800">
                    Blog
                  </div>

                  <div className="mt-1 text-[11px] text-slate-500">
                    Hospital operations insights
                  </div>
                </div>
              </Link>
            </div>
          </div>

          {/* About Us */}
          <Link
            href="/about-us"
            className="rounded-lg px-3.5 py-2.5 text-[13px] font-semibold text-slate-600 transition hover:bg-slate-50 hover:text-blue-600"
          >
            About Us
          </Link>

          {/* FAQ */}
          <Link
            href="/faq"
            className="rounded-lg px-3.5 py-2.5 text-[13px] font-semibold text-slate-600 transition hover:bg-slate-50 hover:text-blue-600"
          >
            FAQ
          </Link>
        </nav>

        {/* Desktop Login */}
        <div className="ml-4 hidden items-center border-l border-slate-400 pl-4 lg:flex">
          <Link
            href="https://www.qrbuddy.in/login?redirect=/admin/e-ticket/"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg px-3.5 py-2.5 text-[14px] font-semibold text-blue-600 transition hover:bg-slate-50"
          >
            Login
          </Link>
        </div>

        {/* Desktop CTA */}
        <div className="ml-4 hidden lg:block">
          <Link
            href="/contact"
            className="group flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-[13px] font-bold text-white shadow-[0_8px_24px_rgba(37,99,235,0.22)] transition hover:bg-blue-700 hover:shadow-[0_10px_28px_rgba(37,99,235,0.30)]"
          >
            Request a walkthrough
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        {/* Mobile Actions */}
        <div className="ml-auto flex items-center gap-2 lg:hidden">

          {/* Mobile Login - Outside Menu */}
          <Link
            href="https://www.qrbuddy.in/login?redirect=/admin/e-ticket/"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg px-3 py-2 text-sm font-semibold text-blue-600 transition hover:bg-slate-50"
          >
            Login
          </Link>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 text-slate-700"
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

      {/* Mobile Navigation */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white lg:hidden">
          <nav className="flex flex-col px-5 py-4">

            {/* Solutions */}
            <details className="group border-b border-slate-100">
              <summary className="flex cursor-pointer list-none items-center justify-between py-3.5 text-sm font-semibold text-slate-700">
                Solutions

                <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" />
              </summary>

              <div className="pb-3 pl-2">

                <Link
                  href="/hospital-operations"
                  onClick={() => setMobileOpen(false)}
                  className="flex gap-3 rounded-xl px-3 py-3 transition hover:bg-slate-50"
                >
                  <Building2 className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />

                  <div>
                    <div className="text-sm font-bold text-slate-800">
                      Hospital Operations
                    </div>

                    <div className="mt-1 text-xs leading-5 text-slate-500">
                      Bring operational workflows into one system.
                    </div>
                  </div>
                </Link>

                <Link
                  href="/operational-excellence"
                  onClick={() => setMobileOpen(false)}
                  className="mt-1 flex gap-3 rounded-xl px-3 py-3 transition hover:bg-slate-50"
                >
                  <Layers3 className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />

                  <div>
                    <div className="text-sm font-bold text-slate-800">
                      Operational Excellence
                    </div>

                    <div className="mt-1 text-xs leading-5 text-slate-500">
                      Improve accountability, visibility and execution.
                    </div>
                  </div>
                </Link>

              </div>
            </details>

            {/* Modules */}
            <Link
              href="/#modules"
              onClick={() => setMobileOpen(false)}
              className="border-b border-slate-100 py-3.5 text-sm font-semibold text-slate-700"
            >
              Modules
            </Link>

            {/* Use Cases */}
            <Link
              href="/#use-cases"
              onClick={() => setMobileOpen(false)}
              className="border-b border-slate-100 py-3.5 text-sm font-semibold text-slate-700"
            >
              Use Cases
            </Link>

            {/* Resources */}
            <details className="group border-b border-slate-100">
              <summary className="flex cursor-pointer list-none items-center justify-between py-3.5 text-sm font-semibold text-slate-700">
                Resources

                <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" />
              </summary>

              <div className="pb-3 pl-2">

                <Link
                  href="/blog"
                  onClick={() => setMobileOpen(false)}
                  className="flex gap-3 rounded-xl px-3 py-3 transition hover:bg-slate-50"
                >
                  <BookOpen className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />

                  <div>
                    <div className="text-sm font-bold text-slate-800">
                      Blog
                    </div>

                    <div className="mt-1 text-xs text-slate-500">
                      Hospital operations insights
                    </div>
                  </div>
                </Link>

              </div>
            </details>

            {/* About Us */}
            <Link
              href="/about-us"
              onClick={() => setMobileOpen(false)}
              className="border-b border-slate-100 py-3.5 text-sm font-semibold text-slate-700"
            >
              About Us
            </Link>

            {/* FAQ */}
            <Link
              href="/faq"
              onClick={() => setMobileOpen(false)}
              className="border-b border-slate-100 py-3.5 text-sm font-semibold text-slate-700"
            >
              FAQ
            </Link>

            {/* Mobile CTA */}
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3.5 text-sm font-bold text-white"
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