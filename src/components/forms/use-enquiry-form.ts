"use client";

import { useRef, useState, type FormEvent } from "react";
import type { EnquiryResponse } from "@/lib/api-types";
import type { FieldErrors } from "@/lib/validation";

type Status = "idle" | "submitting" | "success";

function focusField(form: HTMLFormElement, errors: FieldErrors) {
  const first = Array.from(form.elements).find(
    (element): element is HTMLInputElement => "name" in element && String(element.name) in errors,
  );
  first?.focus();
}

/** Validation, submission, loading, errors and confirmation for the enquiry form. */
export function useEnquiryForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [reference, setReference] = useState<string | null>(null);
  const startedAt = useRef<number | null>(null);

  function markStarted() {
    startedAt.current ??= Date.now();
  }

  /** Form-level change handler: drops the error on the field being edited. */
  function clearFieldError(event: FormEvent<HTMLFormElement>) {
    const { name } = event.target as EventTarget & { name?: string };
    setErrors((current) => {
      if (!name || !(name in current)) return current;
      const next = { ...current };
      delete next[name];
      return next;
    });
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    setStatus("submitting");
    setFormError(null);

    try {
      // Loaded on submit, so the validation library never slows down the page.
      const { enquirySchema, toFieldErrors } = await import("@/lib/validation");
      const checked = enquirySchema.safeParse(values);
      if (!checked.success) {
        const found = toFieldErrors(checked.error);
        setErrors(found);
        setStatus("idle");
        focusField(form, found);
        return;
      }

      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, elapsedMs: Date.now() - (startedAt.current ?? Date.now()) }),
      });
      const result = (await response.json()) as EnquiryResponse;

      if (result.ok) {
        setErrors({});
        setReference(result.reference);
        setStatus("success");
        return;
      }
      setErrors(result.fieldErrors ?? {});
      setFormError(result.message);
      setStatus("idle");
      if (result.fieldErrors) focusField(form, result.fieldErrors);
    } catch {
      setFormError("We could not reach our server, so your request was not sent. Check your connection and try again.");
      setStatus("idle");
    }
  }

  function reset() {
    startedAt.current = null;
    setErrors({});
    setFormError(null);
    setReference(null);
    setStatus("idle");
  }

  return { status, errors, formError, reference, submit, reset, clearFieldError, markStarted };
}
