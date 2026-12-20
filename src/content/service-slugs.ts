/** Kept apart from the page copy so the form rules stay small in the browser. */
export const serviceSlugs = [
  "radio-activation",
  "signal-reception",
  "missing-channels",
  "subscription-help",
] as const;

export type ServiceSlug = (typeof serviceSlugs)[number];

/** What a visitor can pick in the form. */
export const topics = [...serviceSlugs, "something-else"] as const;

export const replyMethods = ["phone", "email"] as const;
