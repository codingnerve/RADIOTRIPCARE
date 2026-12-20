import "server-only";

const MIN_FILL_MS = 2000;

/** Honeypot field, time spent on the form, and a same-site check. */
export function looksLikeSpam(request: Request, body: Record<string, unknown>) {
  if (typeof body.website === "string" && body.website.trim() !== "") return true;
  if (typeof body.elapsedMs !== "number" || body.elapsedMs < MIN_FILL_MS) return true;

  const site = request.headers.get("sec-fetch-site");
  return site !== null && site !== "same-origin";
}
