"use client";

import { Car, CircleHelp, Mail, MessageSquareText, Phone, Radio, User } from "lucide-react";
import { ConsentField, Honeypot, ReplyByField, SelectField, TextAreaField, TextField } from "@/components/forms/fields";
import { FormError, FormSuccess, SubmitButton } from "@/components/forms/form-feedback";
import { useEnquiryForm } from "@/components/forms/use-enquiry-form";
import type { ServiceOption } from "@/content/services";
import { cn } from "@/lib/cn";

type EnquiryFormProps = { services: ServiceOption[]; defaultTopic?: string };

/** Lays itself out by its own width, so it fits a full column or a narrow sidebar. */
export function EnquiryForm({ services, defaultTopic }: EnquiryFormProps) {
  const { status, errors, formError, reference, submit, reset, clearFieldError, markStarted } = useEnquiryForm();

  if (status === "success") return <FormSuccess reference={reference} onReset={reset} />;

  return (
    <form noValidate onSubmit={submit} onFocus={markStarted} onChange={clearFieldError} className="@container relative">
      <Honeypot />
      <div className="grid gap-px overflow-hidden rounded-(--radius-panel) border border-line bg-line shadow-(--shadow-panel) @lg:grid-cols-2">
        <SelectField
          label="What is it about?"
          icon={CircleHelp}
          name="topic"
          defaultValue={defaultTopic ?? ""}
          error={errors.topic}
          shellClassName="@lg:col-span-2"
        >
          <option value="" disabled>
            Choose one
          </option>
          {services.map((service) => (
            <option key={service.slug} value={service.slug}>
              {service.title}
            </option>
          ))}
          <option value="something-else">Something else</option>
        </SelectField>
        <TextAreaField
          label="What is the radio doing?"
          icon={MessageSquareText}
          name="message"
          rows={4}
          placeholder="The message on the screen, when it started and what you have tried"
          error={errors.message}
          shellClassName="@lg:col-span-2"
        />
        <TextField
          label="Your car"
          icon={Car}
          optional
          name="vehicle"
          placeholder="Make, model and year"
          error={errors.vehicle}
        />
        <TextField
          label="Your radio"
          icon={Radio}
          optional
          name="radio"
          placeholder="Factory, plug-in, not sure"
          error={errors.radio}
        />
        <TextField
          label="Full name"
          icon={User}
          name="fullName"
          autoComplete="name"
          placeholder="First and last"
          error={errors.fullName}
          shellClassName="@lg:col-span-2"
        />
        <TextField
          label="Email address"
          icon={Mail}
          type="email"
          name="email"
          autoComplete="email"
          placeholder="name@example.com"
          error={errors.email}
        />
        <TextField
          label="Phone number"
          icon={Phone}
          type="tel"
          name="phone"
          autoComplete="tel"
          placeholder="Include area code"
          error={errors.phone}
        />
        <ReplyByField error={errors.replyBy} className="@lg:col-span-2" />
        <ConsentField error={errors.consent} className="@lg:col-span-2" />
        <div className="bg-white p-3 @lg:col-span-2">
          <SubmitButton pending={status === "submitting"} className="w-full">
            Send Request
          </SubmitButton>
        </div>
      </div>
      <FormError message={formError} className={cn(formError && "mt-4")} />
    </form>
  );
}
