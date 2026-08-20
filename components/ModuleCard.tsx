import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Module } from "@/lib/data";
export function ModuleCard({ module }: { module: Module }) {
  const Icon = module.icon;
  return (
    <Link
      href={`/modules/${module.slug}`}
      className="group flex min-h-[225px] flex-col rounded-[20px] border border-[#dce6ee] bg-white p-6 shadow-[0_8px_30px_rgba(16,45,70,0.05)] transition hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(16,45,70,0.10)]"
    >
      <span className="mb-3 grid h-[42px] w-[42px] place-items-center rounded-xl bg-[#eef5ff] text-[#155eef]">
        <Icon size={21} />
      </span>
      <h3 className="my-3 text-[20px] font-extrabold leading-tight tracking-[-0.02em] text-[#0b1b2b]">
        {module.name}
      </h3>
      <p className="text-md text-[#607083]">{module.short}</p>
      <span className="mt-3 flex items-center gap-1 text-[13px] font-bold text-[#155eef]">
        Explore module <ArrowRight size={14} className="align-middle" />
      </span>
    </Link>
  );
}
