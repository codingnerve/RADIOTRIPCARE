import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/sections/breadcrumbs";
import { site } from "@/config/site";

type LegalPageProps = { title: string; path: string; intro: string; children: ReactNode };

export function LegalPage({ title, path, intro, children }: LegalPageProps) {
  return (
    <div className="wrap pt-6 pb-24 lg:pt-8 lg:pb-32">
      <Breadcrumbs crumbs={[{ label: title, href: path }]} />
      <header className="pt-8 pb-12 lg:pt-12 lg:pb-16">
        <h1 className="display-1">{title}</h1>
        <p className="mt-6 max-w-[60ch] text-lg leading-relaxed text-slate">{intro}</p>
        <p className="mt-4 text-[0.95rem] text-slate">Last updated December 20, 2026</p>
      </header>
      <div className="divide-y divide-line border-t border-line">{children}</div>
    </div>
  );
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid gap-x-16 gap-y-4 py-9 lg:grid-cols-[1fr_2fr]">
      <h2 className="text-xl font-bold tracking-[-0.015em]">{title}</h2>
      <div className="max-w-[68ch] space-y-4 leading-relaxed text-ink [&_a]:text-blue [&_a]:underline [&_a]:underline-offset-4 [&_li]:pl-1.5 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
        {children}
      </div>
    </section>
  );
}

export function LegalContact() {
  return (
    <p>
      Email <a href={site.emailHref}>{site.email}</a> or call <a href={site.phoneHref}>{site.phone}</a>.
    </p>
  );
}
