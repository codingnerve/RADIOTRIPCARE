"use client";

import { useState } from "react";
import { TextLink } from "@/components/ui/text-link";
import { radioMessages } from "@/content/radio-messages";
import { cn } from "@/lib/cn";

/** A car radio that explains itself: each preset shows a message and what it usually means. */
export function RadioUnit() {
  const [index, setIndex] = useState(0);
  const message = radioMessages[index];

  return (
    <div className="overflow-hidden rounded-(--radius-panel) bg-white shadow-(--shadow-panel)">
      <div className="on-navy bg-navy-deep p-3 sm:p-4">
        <div className="rounded-(--radius-control) border border-navy-line bg-[#071727] px-4 py-4 sm:px-5">
          <div className="flex items-center justify-between text-[0.8125rem] text-teal-soft/80">
            <span>Satellite radio</span>
            <span aria-hidden className="flex h-3.5 items-end gap-[3px]">
              {[1, 2, 3, 4].map((bar) => (
                <span
                  key={bar}
                  className={cn(
                    "w-1 rounded-[1px] transition-colors duration-300",
                    bar <= message.bars ? "bg-teal-soft" : "bg-navy-line",
                  )}
                  style={{ height: `${bar * 25}%` }}
                />
              ))}
            </span>
          </div>
          <p
            key={message.screen}
            className="enter mt-2 font-matrix text-[clamp(1rem,5.8vw,2.6rem)] leading-tight font-black whitespace-nowrap text-teal-soft uppercase [--delay:0ms] lg:text-[clamp(1.5rem,2.85vw,2.6rem)]"
          >
            {message.screen}
          </p>
        </div>
        <div role="group" aria-label="Choose the message on your radio" className="mt-3 grid grid-cols-4 gap-2">
          {radioMessages.map((item, position) => (
            <button
              key={item.screen}
              type="button"
              aria-pressed={position === index}
              aria-label={item.label}
              onClick={() => setIndex(position)}
              className="min-h-11 cursor-pointer rounded-md border border-navy-line bg-navy font-display text-lg font-bold text-white/80 transition-colors hover:bg-navy-line hover:text-white aria-pressed:border-amber aria-pressed:bg-amber aria-pressed:text-navy"
            >
              {position + 1}
            </button>
          ))}
        </div>
      </div>
      <div aria-live="polite" className="p-5 sm:min-h-44 sm:px-6">
        <p className="font-semibold text-navy">{message.meaning}</p>
        <p className="mt-1.5 leading-relaxed text-slate-deep">{message.tryThis}</p>
        <TextLink href={`/services/${message.guide}`} className="mt-1">
          Read the guide
        </TextLink>
      </div>
    </div>
  );
}
