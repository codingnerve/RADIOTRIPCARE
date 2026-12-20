"use client";

import { useEffect, useRef } from "react";
import { CircleAlert, CircleCheck, LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { site } from "@/config/site";
import { cn } from "@/lib/cn";

const contactLink = "font-semibold underline underline-offset-2";

export function FormError({ message, className }: { message: string | null; className?: string }) {
  return (
    <div role="alert" className={className}>
      {message && (
        <div className="flex gap-3 rounded-(--radius-control) border border-danger/30 bg-[#fdf3f2] px-4 py-3 text-[0.95rem] text-danger">
          <CircleAlert aria-hidden className="mt-0.5 size-5 shrink-0" />
          <p>
            {message} You can also call{" "}
            <a className={contactLink} href={site.phoneHref}>
              {site.phone}
            </a>{" "}
            or email{" "}
            <a className={contactLink} href={site.emailHref}>
              {site.email}
            </a>
            .
          </p>
        </div>
      )}
    </div>
  );
}

export function FormSuccess({ reference, onReset, className }: { reference: string | null; onReset: () => void; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => ref.current?.focus(), []);

  return (
    <div
      ref={ref}
      tabIndex={-1}
      role="status"
      className={cn("rounded-(--radius-panel) border border-teal/40 bg-[#f1fafa] p-6 outline-none sm:p-8", className)}
    >
      <CircleCheck aria-hidden className="size-9 text-teal" strokeWidth={1.75} />
      <h3 className="display-3 mt-4">Your request is in</h3>
      <p className="mt-2 max-w-[60ch] text-ink">
        Thank you. Our team will read it and reply the way you asked.
      </p>
      <p className="mt-4 text-ink">
        Reference: <strong className="font-semibold tracking-wide text-navy tabular-nums">{reference}</strong>
      </p>
      <Button type="button" variant="outline" onClick={onReset} className="mt-6">
        Send another request
      </Button>
    </div>
  );
}

export function SubmitButton({ pending, children, className }: { pending: boolean; children: string; className?: string }) {
  return (
    <Button type="submit" disabled={pending} className={className}>
      {pending && <LoaderCircle aria-hidden className="size-5 animate-spin" />}
      {pending ? "Sending…" : children}
    </Button>
  );
}
