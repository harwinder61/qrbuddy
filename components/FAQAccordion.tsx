"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

type FAQ = {
  question: string;
  answer: string;
};

export default function FAQAccordion({
  questions,
}: {
  questions: FAQ[];
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">

      {questions.map((faq, index) => {
        const isOpen = openIndex === index;

        return (
          <div
            key={faq.question}
            className="border-b border-slate-200 last:border-b-0"
          >

            <button
              type="button"
              onClick={() =>
                setOpenIndex(isOpen ? null : index)
              }
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-6 px-5 py-5 text-left transition hover:bg-slate-50 sm:px-6"
            >

              <span className="text-sm font-bold leading-6 text-slate-800 sm:text-[15px]">
                {faq.question}
              </span>

              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 transition ${
                  isOpen
                    ? "rotate-180 border-blue-200 bg-blue-50 text-blue-600"
                    : ""
                }`}
              >
                <ChevronDown className="h-4 w-4" />
              </span>

            </button>

            <div
              className={`grid transition-all duration-300 ease-in-out ${
                isOpen
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">

                <div className="px-5 pb-6 pr-14 text-sm leading-7 text-slate-500 sm:px-6 sm:pr-16">
                  {faq.answer}
                </div>

              </div>
            </div>

          </div>
        );
      })}

    </div>
  );
}