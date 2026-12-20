import "server-only";
import type { Collection } from "mongodb";
import { getDb } from "@/server/db/mongo";

type RateLimitDocument = { _id: string; count: number; expiresAt: Date };

let indexReady: Promise<unknown> | undefined;

async function rateLimits(): Promise<Collection<RateLimitDocument>> {
  const collection = (await getDb()).collection<RateLimitDocument>("rate_limits");
  indexReady ??= collection.createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 }).catch((error) => {
    indexReady = undefined;
    throw error;
  });
  await indexReady;
  return collection;
}

/** Adds one hit and returns the total for this window. MongoDB deletes old windows itself. */
export async function countHit(key: string, expiresAt: Date) {
  const result = await (
    await rateLimits()
  ).findOneAndUpdate(
    { _id: key },
    { $inc: { count: 1 }, $setOnInsert: { expiresAt } },
    { upsert: true, returnDocument: "after" },
  );
  return result?.count ?? 1;
}
