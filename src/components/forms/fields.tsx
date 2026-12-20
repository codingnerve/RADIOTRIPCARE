"use client";

import { useId, type ComponentProps, type ReactNode } from "react";
import Link from "next/link";
import { ChevronDown, Mail, Phone, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";

type FieldShellProps = {
  label: string;
  icon?: LucideIcon;
  error?: string;
  optional?: boolean;
  className?: string;
  children: (props: { id: string; "aria-invalid"?: true; "aria-describedby"?: string }) => ReactNode;
};

/** One cell of the hairline panel. The whole cell lights up while its control has focus. */
function FieldShell({ label, icon: Icon, error, optional, className, children }: FieldShellProps) {
  const id = useId();
  return (
    <div
      className={cn(
        "flex flex-col bg-white px-4 pt-3 pb-2.5 transition-shadow focus-within:shadow-[inset_0_0_0_2px_var(--color-blue)]",
        error && "shadow-[inset_0_0_0_2px_var(--color-danger)]",
        className,
      )}
    >
      <label htmlFor={id} className="flex items-center gap-2 text-[0.8125rem] font-semibold text-navy">
        {Icon && <Icon aria-hidden className="size-4 text-blue" strokeWidth={1.75} />}
        {label}
        {optional && <span className="font-normal text-slate">Optional</span>}
      </label>
      {children({
        id,
        ...(error ? { "aria-invalid": true as const, "aria-describedby": `${id}-error` } : {}),
      })}
      {error && (
        <p id={`${id}-error`} className="mt-1 text-[0.8125rem] leading-snug text-danger">
          {error}
        </p>
      )}
    </div>
  );
}

const control =
  "w-full bg-transparent py-1.5 text-base text-ink outline-none placeholder:text-slate focus-visible:outline-none";

type Shared = Pick<FieldShellProps, "label" | "icon" | "error" | "optional"> & { shellClassName?: string };

export function TextField({ label, icon, error, optional, shellClassName, ...props }: Shared & ComponentProps<"input">) {
  return (
    <FieldShell {...{ label, icon, error, optional }} className={shellClassName}>
      {(a11y) => <input {...props} {...a11y} className={control} />}
    </FieldShell>
  );
}

export function TextAreaField({ label, icon, error, optional, shellClassName, className, ...props }: Shared & ComponentProps<"textarea">) {
  return (
    <FieldShell {...{ label, icon, error, optional }} className={shellClassName}>
      {(a11y) => <textarea {...props} {...a11y} className={cn(control, "resize-y", className)} />}
    </FieldShell>
  );
}

export function SelectField({ label, icon, error, optional, shellClassName, children, ...props }: Shared & ComponentProps<"select">) {
  return (
    <FieldShell {...{ label, icon, error, optional }} className={shellClassName}>
      {(a11y) => (
        <span className="relative block">
          <select {...props} {...a11y} className={cn(control, "cursor-pointer appearance-none truncate pr-7")}>
            {children}
          </select>
          <ChevronDown aria-hidden className="pointer-events-none absolute top-1/2 right-0 size-4 -translate-y-1/2 text-slate" />
        </span>
      )}
    </FieldShell>
  );
}

const replyOptions = [
  { value: "phone", label: "Call me", icon: Phone },
  { value: "email", label: "Email me", icon: Mail },
];

export function ReplyByField({ error, className }: { error?: string; className?: string }) {
  return (
    <fieldset className={cn("bg-white px-4 pt-3 pb-3.5", className)}>
      <legend className="float-left mb-2 w-full text-[0.8125rem] font-semibold text-navy">How should we reply?</legend>
      <div className="clear-both flex flex-wrap gap-2">
        {replyOptions.map(({ value, label, icon: Icon }, index) => (
          <label
            key={value}
            className="flex min-h-11 cursor-pointer items-center gap-2 rounded-(--radius-control) border border-line px-4 text-[0.95rem] text-slate-deep transition-colors hover:border-navy/40 has-checked:border-blue has-checked:bg-blue/6 has-checked:font-semibold has-checked:text-navy has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-blue"
          >
            <input type="radio" name="replyBy" value={value} defaultChecked={index === 0} className="sr-only" />
            <Icon aria-hidden className="size-4" /> {label}
          </label>
        ))}
      </div>
      {error && <p className="mt-2 text-[0.8125rem] text-danger">{error}</p>}
    </fieldset>
  );
}

export function ConsentField({ error, className }: { error?: string; className?: string }) {
  const id = useId();
  return (
    <div className={cn("bg-white px-4 py-3.5", error && "shadow-[inset_0_0_0_2px_var(--color-danger)]", className)}>
      <label htmlFor={id} className="flex cursor-pointer gap-3 text-[0.9rem] leading-relaxed text-ink">
        <input
          id={id}
          type="checkbox"
          name="consent"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className="mt-0.5 size-5 shrink-0 cursor-pointer accent-blue"
        />
        <span>
          RadioTripCare may call or email me about this request, as described in the{" "}
          <Link href="/privacy-policy" className="text-blue underline underline-offset-2 hover:text-blue-deep">
            Privacy Policy
          </Link>
          .
        </span>
      </label>
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-[0.8125rem] text-danger">
          {error}
        </p>
      )}
      <p className="mt-2 text-[0.8125rem] text-slate-deep">Please leave out card numbers and passwords.</p>
    </div>
  );
}

/** Hidden from people, tempting for bots. */
export function Honeypot() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
      <label>
        Website
        <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
      </label>
    </div>
  );
}
