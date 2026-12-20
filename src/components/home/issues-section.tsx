import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { commonIssues } from "@/content/radio-messages";

export function IssuesSection() {
  return (
    <section className="section">
      <div className="wrap">
        <h2 className="display-2 max-w-[16ch]">Does this sound like your radio?</h2>
        <ul className="mt-12 grid border-t border-line md:grid-cols-2 md:gap-x-16">
          {commonIssues.map((issue) => (
            <li key={issue.title} className="reveal group relative flex gap-6 border-b border-line py-7">
              <div className="flex-1">
                <h3 className="text-xl leading-snug font-bold tracking-[-0.015em]">
                  <Link
                    href={`/services/${issue.guide}`}
                    className="transition-colors group-hover:text-blue after:absolute after:inset-0"
                  >
                    {issue.title}
                  </Link>
                </h3>
                <p className="mt-2 max-w-[52ch] leading-relaxed text-slate">{issue.text}</p>
              </div>
              <ArrowRight
                aria-hidden
                className="mt-1 size-5 shrink-0 text-blue transition-transform duration-200 group-hover:translate-x-1"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
