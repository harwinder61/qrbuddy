import Link from "next/link";
import { ArrowRight } from "lucide-react";
export function CTA({
  title = "Bring your hospital operations into one measurable system.",
  text = "See how Qrbuddy can digitize your workflows, connect teams and give leadership one operational truth.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <div className="border-b border-white/10">
        <div className="mx-auto max-w-[1180px] px-5 py-14 sm:px-8 lg:px-0 lg:py-16">
         <div className="flex flex-col items-start justify-between gap-7 rounded-[28px] bg-gradient-to-br from-[#0b2d4b] to-[#155eef] p-8 text-white md:flex-row md:items-center md:p-[52px]">

            <div className="max-w-2xl">
              <div className="mb-3 text-[11px] font-bold uppercase tracking-[0.16em] text-blue-400">
                Ready to bring operational clarity to your organization?
              </div>

              <h2 className="text-2xl font-bold tracking-[-0.03em] text-white sm:text-3xl">
                Turn operational complexity into accountable execution.
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-6 text-slate-200">
                See how Qrbuddy can connect requests, workflows, SOPs, assets, audits, feedback and compliance into one operating model.
              </p>
            </div>

            <Link
              href="/contact"
              className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-black shadow-[0_10px_30px_rgba(37,99,235,0.25)] transition hover:bg-blue-500"
            >
              Request a walkthrough

              <ArrowRight
                size={17}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </Link>

          </div>
        </div>
      </div>
  );
}
