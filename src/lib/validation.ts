import { z } from "zod";
import { replyMethods, topics } from "@/content/service-slugs";

/**
 * Form rules shared by the browser and the API. The browser loads this file
 * only when the form is submitted; the API always re-checks everything.
 */

/** 15-16 digit numbers that pass the Luhn check. Radio IDs are shorter, so they are allowed. */
function containsCardNumber(value: string) {
  const candidates = value.match(/\d(?:[ -]?\d){14,15}/g) ?? [];
  return candidates.some((candidate) => {
    const digits = candidate.replace(/\D/g, "");
    let sum = 0;
    for (let i = 0; i < digits.length; i += 1) {
      let digit = Number(digits[digits.length - 1 - i]);
      if (i % 2 === 1) {
        digit *= 2;
        if (digit > 9) digit -= 9;
      }
      sum += digit;
    }
    return sum % 10 === 0;
  });
}

const freeText = (max: number, required = "Please fill in this field.") =>
  z
    .string({ error: required })
    .trim()
    .max(max, `Please keep this under ${max} characters.`)
    .refine((value) => !containsCardNumber(value), {
      message: "This looks like a card number. Please remove it. We never need payment details here.",
    });

const fullName = z
  .string({ error: "Please enter your name." })
  .trim()
  .min(2, "Please enter your name.")
  .max(100, "Please keep your name under 100 characters.");

const email = z
  .string({ error: "Please enter your email address." })
  .trim()
  .toLowerCase()
  .min(1, "Please enter your email address.")
  .max(200, "That email address is too long.")
  .pipe(z.email("Please enter a valid email, like name@example.com."));

const isPhone = (value: string) => {
  const digits = value.replace(/\D/g, "");
  return /^[\d\s()+.\-]+$/.test(value) && digits.length >= 10 && digits.length <= 15;
};

const phone = z
  .string({ error: "Please enter your phone number." })
  .trim()
  .min(1, "Please enter your phone number.")
  .refine(isPhone, "Please enter a full phone number, including area code.");

const message = freeText(2000, "Please tell us what the radio is doing.").pipe(
  z.string().min(10, "Please add a little more detail, at least 10 characters."),
);

const choice = "Please choose what this is about.";

export const enquirySchema = z.object({
  topic: z.enum(topics, { error: choice }),
  fullName,
  email,
  phone,
  message,
  vehicle: freeText(120).optional().default(""),
  radio: freeText(120).optional().default(""),
  replyBy: z.enum(replyMethods, { error: "Please choose how we should reply." }),
  consent: z.literal("on", { error: "Please check this box so we can reply to you." }),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;
export type FieldErrors = Record<string, string>;

/** First message per field, ready to show beside the input. */
export function toFieldErrors(error: z.ZodError): FieldErrors {
  const errors: FieldErrors = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    errors[key] ??= issue.message;
  }
  return errors;
}
