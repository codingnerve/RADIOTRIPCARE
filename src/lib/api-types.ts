export type EnquiryResponse =
  | { ok: true; reference: string }
  | {
      ok: false;
      code: "invalid" | "rejected" | "rate_limited" | "unavailable" | "error";
      message: string;
      fieldErrors?: Record<string, string>;
    };
