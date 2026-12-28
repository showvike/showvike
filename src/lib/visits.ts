import "server-only";
import { MongoClient } from "mongodb";

async function connect() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("Missing MongoDB configuration");
  const client = new MongoClient(uri, { serverSelectionTimeoutMS: 4000 });
  try {
    const collection = client
      .db(process.env.MONGODB_DB_NAME || "showvike")
      .collection<{
        time: Date;
        visitorId: string;
        details: Record<string, string>;
      }>("visits");
    await collection.createIndex({ time: -1, _id: -1 });
    await collection.createIndex({ visitorId: 1 });
    return collection;
  } catch (error) {
    await client.close();
    throw error;
  }
}
let pending: ReturnType<typeof connect> | undefined;
export function visits() {
  return (pending ??= connect().catch((error) => {
    pending = undefined;
    throw error;
  }));
}
