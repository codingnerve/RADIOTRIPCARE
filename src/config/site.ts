/**
 * Business details used across the site.
 *
 * Phone and email default to the support line and inbox below;
 * NEXT_PUBLIC_SUPPORT_PHONE and NEXT_PUBLIC_SUPPORT_EMAIL override them
 * (see .env.example). Hours come only from NEXT_PUBLIC_SUPPORT_HOURS.
 */
const SUPPORT_PHONE = "1-877-438-0912";
const SUPPORT_EMAIL = "radiotripcare@gmail.com";

const phone = process.env.NEXT_PUBLIC_SUPPORT_PHONE?.trim() || SUPPORT_PHONE;
const email = process.env.NEXT_PUBLIC_SUPPORT_EMAIL?.trim() || SUPPORT_EMAIL;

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
  hasEmail: true,
  /** Only shown when set. Leave empty until the hours are confirmed. */
  hours: process.env.NEXT_PUBLIC_SUPPORT_HOURS?.trim() || null,
} as const;
