import "server-only";
import { MongoClient, type Db } from "mongodb";

export class DatabaseNotConfiguredError extends Error {
  constructor() {
    super("MONGODB_URI is not set. See .env.example.");
    this.name = "DatabaseNotConfiguredError";
  }
}

// Reused across requests, and across hot reloads in development.
const globalForMongo = globalThis as typeof globalThis & { _mongo?: Promise<MongoClient> };

export async function getDb(): Promise<Db> {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new DatabaseNotConfiguredError();

  globalForMongo._mongo ??= new MongoClient(uri, {
    serverSelectionTimeoutMS: 5000,
    maxPoolSize: 10,
  })
    .connect()
    .catch((error) => {
      // Let the next request try again instead of caching the failure.
      globalForMongo._mongo = undefined;
      throw error;
    });

  const client = await globalForMongo._mongo;
  return client.db(process.env.MONGODB_DB || "radiotripcare");
}
