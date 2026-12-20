import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";

export function TextLink({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <Link
      href={href}
      className={cn("group/link inline-flex min-h-11 items-center gap-2 font-semibold text-blue hover:text-blue-deep", className)}
    >
      <span className="underline decoration-blue/30 underline-offset-4 transition-colors group-hover/link:decoration-current">
        {children}
      </span>
      <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover/link:translate-x-1" />
    </Link>
  );
}
