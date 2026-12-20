import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { JsonLd } from "@/components/ui/json-ld";
import { site } from "@/config/site";
import { cn } from "@/lib/cn";

export type Crumb = { label: string; href: string };

export function Breadcrumbs({ crumbs, onNavy = false }: { crumbs: Crumb[]; onNavy?: boolean }) {
  const all = [{ label: "Home", href: "/" }, ...crumbs];
  return (
    <nav aria-label="Breadcrumb">
      <ol className={cn("flex flex-wrap items-center gap-x-1.5 text-[0.9rem]", onNavy ? "text-white/75" : "text-slate-deep")}>
        {all.map((crumb, index) => (
          <li key={crumb.href} className="flex items-center gap-1.5">
            {index > 0 && <ChevronRight aria-hidden className="size-3.5 opacity-60" />}
            {index < all.length - 1 ? (
              <Link href={crumb.href} className="inline-flex min-h-8 items-center hover:underline hover:underline-offset-4">
                {crumb.label}
              </Link>
            ) : (
              <span aria-current="page" className={cn("font-medium", onNavy ? "text-white" : "text-navy")}>
                {crumb.label}
              </span>
            )}
          </li>
        ))}
      </ol>
      <JsonLd
        data={{
          "@type": "BreadcrumbList",
          itemListElement: all.map((crumb, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: crumb.label,
            item: `${site.url}${crumb.href === "/" ? "" : crumb.href}`,
          })),
        }}
      />
    </nav>
  );
}
