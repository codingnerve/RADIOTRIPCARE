import "server-only";
import { createHmac } from "node:crypto";
import { countHit } from "@/server/models/rate-limit.model";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 8;

/**
 * Uses the first x-forwarded-for address. Vercel and most hosts set this header
 * themselves; on your own server, make the proxy overwrite it.
 */
function clientIp(request: Request) {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown"
  );
}

export async function isRateLimited(request: Request) {
  const window = Math.floor(Date.now() / WINDOW_MS);
  const ipHash = createHmac("sha256", process.env.RATE_LIMIT_SALT || "radiotripcare")
    .update(clientIp(request))
    .digest("hex")
    .slice(0, 32);
  const hits = await countHit(`${ipHash}:${window}`, new Date((window + 1) * WINDOW_MS));
  return hits > MAX_REQUESTS;
}
