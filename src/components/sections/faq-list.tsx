import { Plus } from "lucide-react";
import type { Faq } from "@/content/faqs";

/** Native details elements: the answers work without JavaScript and show up in find-in-page. */
export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {faqs.map((faq) => (
        <details key={faq.question} className="faq group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-semibold text-navy hover:text-blue">
            {faq.question}
            <Plus aria-hidden className="size-5 shrink-0 text-blue transition-transform duration-300 group-open:rotate-45" />
          </summary>
          <p className="max-w-[68ch] pb-6 leading-relaxed text-slate-deep">{faq.answer}</p>
        </details>
      ))}
    </div>
  );
}
