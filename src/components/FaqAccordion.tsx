"use client";

import { useState } from "react";
import type { FaqItem } from "@/lib/types";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  if (!items || items.length === 0) return null;

  return (
    <div className="border-y border-[#DDD4C6] divide-y divide-[#DDD4C6]">
      {items.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div key={idx}>
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between gap-6 py-7 text-left group cursor-pointer"
            >
              <span className="font-serif text-lg sm:text-xl font-normal text-[#231F1B] group-hover:text-[#9A6B42] transition leading-snug">
                {item.question}
              </span>
              <span
                aria-hidden="true"
                className="font-serif text-2xl font-light text-[#9A6B42] shrink-0 w-7 text-center leading-none select-none"
              >
                {isOpen ? "−" : "+"}
              </span>
            </button>
            {isOpen && (
              <div className="pb-7 pr-10 text-sm sm:text-[15px] text-[#6A6156] font-light leading-relaxed max-w-3xl">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
