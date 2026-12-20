import "server-only";
import type { EnquiryResponse } from "@/lib/api-types";
import { enquirySchema, toFieldErrors } from "@/lib/validation";
import { DatabaseNotConfiguredError } from "@/server/db/mongo";
import { looksLikeSpam } from "@/server/http/spam";
import { createEnquiry } from "@/server/services/enquiry.service";
import { isRateLimited } from "@/server/services/rate-limit.service";

const MAX_BODY_BYTES = 20_000;

function reply(body: EnquiryResponse, status: number, headers?: HeadersInit) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });
}

async function readBody(request: Request): Promise<Record<string, unknown> | null> {
  if (!request.headers.get("content-type")?.includes("application/json")) return null;
  if (Number(request.headers.get("content-length") ?? 0) > MAX_BODY_BYTES) return null;
  try {
    const text = await request.text();
    if (text.length > MAX_BODY_BYTES) return null;
    const body: unknown = JSON.parse(text);
    return typeof body === "object" && body !== null && !Array.isArray(body)
      ? (body as Record<string, unknown>)
      : null;
  } catch {
    return null;
  }
}

export async function handleEnquiry(request: Request) {
  const body = await readBody(request);
  if (!body) {
    return reply({ ok: false, code: "invalid", message: "We could not read that request." }, 400);
  }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    return reply(
      {
        ok: false,
        code: "invalid",
        message: "Please check the highlighted fields.",
        fieldErrors: toFieldErrors(parsed.error),
      },
      422,
    );
  }

  if (looksLikeSpam(request, body)) {
    return reply(
      { ok: false, code: "rejected", message: "We could not accept that. Please wait a moment and try again." },
      400,
    );
  }

  try {
    if (await isRateLimited(request)) {
      return reply(
        {
          ok: false,
          code: "rate_limited",
          message: "You have sent several requests in a short time. Please wait ten minutes and try again.",
        },
        429,
        { "Retry-After": "600" },
      );
    }
    return reply({ ok: true, reference: await createEnquiry(parsed.data) }, 201);
  } catch (error) {
    if (error instanceof DatabaseNotConfiguredError) {
      console.error(`[enquiry] ${error.message}`);
      return reply(
        { ok: false, code: "unavailable", message: "Our online form is unavailable right now, so your request was not sent." },
        503,
      );
    }
    // Log the error type only. The request itself contains personal details.
    console.error("[enquiry] could not save:", error instanceof Error ? error.name : "unknown error");
    return reply(
      { ok: false, code: "error", message: "Something went wrong on our side and your request was not sent." },
      500,
    );
  }
}
