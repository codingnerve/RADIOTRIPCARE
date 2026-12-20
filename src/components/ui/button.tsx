import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

const variants = {
  primary: "bg-amber text-navy hover:bg-amber-deep",
  navy: "bg-navy text-white hover:bg-blue",
  outline: "border border-navy/25 bg-white text-navy hover:border-navy hover:bg-mist",
  "outline-light": "border border-white/40 text-white hover:border-white hover:bg-white/10",
} as const;

const base =
  "inline-flex items-center justify-center gap-2 rounded-(--radius-control) text-[0.975rem] font-semibold whitespace-nowrap transition-colors duration-200 active:translate-y-px";

const sizes = {
  default: "min-h-12 px-5",
  compact: "min-h-11 px-4",
} as const;

type Variant = keyof typeof variants;
type Size = keyof typeof sizes;

export function buttonClass(variant: Variant = "primary", className?: string, size: Size = "default") {
  return cn(base, sizes[size], variants[variant], className);
}

type ButtonLinkProps = { href: string; variant?: Variant; size?: Size; className?: string; children: ReactNode };

/** Uses next/link for pages and a plain anchor for tel:, mailto: and external links. */
export function ButtonLink({ href, variant, size, className, children }: ButtonLinkProps) {
  const classes = buttonClass(variant, className, size);
  return href.startsWith("/") ? (
    <Link href={href} className={classes}>
      {children}
    </Link>
  ) : (
    <a href={href} className={classes}>
      {children}
    </a>
  );
}

export function Button({ variant, className, ...props }: ComponentProps<"button"> & { variant?: Variant }) {
  return (
    <button
      {...props}
      className={buttonClass(variant, cn("cursor-pointer disabled:cursor-wait disabled:opacity-70", className))}
    />
  );
}
