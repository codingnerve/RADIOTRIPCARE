/**
 * Business details used across the site.
 *
 * Phone, email and hours come from environment variables (see .env.example).
 * Until they are set the site shows obvious placeholders, and leaves the
 * details out of structured data so search engines never index them.
 */
const PLACEHOLDER_PHONE = "(000) 000-0000";
const PLACEHOLDER_EMAIL = "your-email@example.com";

const phone = process.env.NEXT_PUBLIC_SUPPORT_PHONE?.trim() || PLACEHOLDER_PHONE;
const email = process.env.NEXT_PUBLIC_SUPPORT_EMAIL?.trim() || PLACEHOLDER_EMAIL;

function toTelHref(value: string) {
  const digits = value.replace(/\D/g, "");
  return `tel:+${digits.length === 10 ? `1${digits}` : digits}`;
}

export const site = {
  name: "RadioTripCare",
  url: "https://radiotripcare.com",
  description:
    "Independent help with car satellite radio in the US: activation, signal problems, missing channels and subscription questions.",
  phone,
  phoneHref: toTelHref(phone),
  hasPhone: phone !== PLACEHOLDER_PHONE,
  email,
  emailHref: `mailto:${email}`,
  hasEmail: email !== PLACEHOLDER_EMAIL,
  /** Only shown when set. Leave empty until the hours are confirmed. */
  hours: process.env.NEXT_PUBLIC_SUPPORT_HOURS?.trim() || null,
} as const;
