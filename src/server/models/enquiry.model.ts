import "server-only";
import type { Collection } from "mongodb";
import type { EnquiryInput } from "@/lib/validation";
import { getDb } from "@/server/db/mongo";

/** consentedAt records when the visitor agreed to be contacted. */
export type EnquiryDocument = Omit<EnquiryInput, "consent"> & {
  reference: string;
  status: "new";
  createdAt: Date;
  consentedAt: Date;
};

let indexesReady: Promise<unknown> | undefined;

async function enquiries(): Promise<Collection<EnquiryDocument>> {
  const collection = (await getDb()).collection<EnquiryDocument>("enquiries");
  indexesReady ??= collection
    .createIndexes([{ key: { reference: 1 }, unique: true }, { key: { createdAt: -1 } }])
    .catch((error) => {
      indexesReady = undefined;
      throw error;
    });
  await indexesReady;
  return collection;
}

export async function insertEnquiry(document: EnquiryDocument) {
  await (await enquiries()).insertOne(document);
}
