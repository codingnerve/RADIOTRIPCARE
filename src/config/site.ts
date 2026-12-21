/**
 * Business details used across the site.
 *
 * The phone number defaults to the support line below; NEXT_PUBLIC_SUPPORT_PHONE
 * overrides it. Email and hours come from environment variables (see
 * .env.example). Until the email is set the site shows an obvious placeholder,
 * and leaves it out of structured data so search engines never index it.
 */
const SUPPORT_PHONE = "1-877-438-0912";
const PLACEHOLDER_EMAIL = "support@radiotripcare.com";

const phone = process.env.NEXT_PUBLIC_SUPPORT_PHONE?.trim() || SUPPORT_PHONE;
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
  hasPhone: true,
  email,
  emailHref: `mailto:${email}`,
  hasEmail: email !== PLACEHOLDER_EMAIL,
  /** Only shown when set. Leave empty until the hours are confirmed. */
  hours: process.env.NEXT_PUBLIC_SUPPORT_HOURS?.trim() || null,
} as const;
