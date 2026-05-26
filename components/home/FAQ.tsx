"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { faq } from "@/data/company";

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="section bg-white">
      <div className="container-page max-w-3xl">
        <div className="text-center">
          <h2 className="section-title">Частые вопросы</h2>
          <p className="mt-3 text-navy-600">
            Не нашли ответ? Напишите нам — ответим в рабочее время.
          </p>
        </div>

        <div className="mt-10 divide-y divide-navy-100 rounded-2xl border border-navy-100">
          {faq.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="font-semibold text-navy-900">{item.q}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-navy-400 transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="px-5 pb-5 text-sm text-navy-600">{item.a}</p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
