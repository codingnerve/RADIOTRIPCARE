import "server-only";
import { randomInt } from "node:crypto";
import type { EnquiryInput } from "@/lib/validation";
import { insertEnquiry } from "@/server/models/enquiry.model";

// No 0/O or 1/I, so a reference is easy to read out over the phone.
const ALPHABET = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";

function createReference() {
  return `RTC-${Array.from({ length: 7 }, () => ALPHABET[randomInt(ALPHABET.length)]).join("")}`;
}

/**
 * Saves the enquiry and returns its reference.
 * To email the team or push to a CRM, do it here after the insert.
 */
export async function createEnquiry(input: EnquiryInput) {
  const reference = createReference();
  const now = new Date();
  await insertEnquiry({
    reference,
    status: "new",
    topic: input.topic,
    message: input.message,
    vehicle: input.vehicle,
    radio: input.radio,
    fullName: input.fullName,
    email: input.email,
    phone: input.phone,
    replyBy: input.replyBy,
    createdAt: now,
    consentedAt: now,
  });
  return reference;
}
