import "server-only";
import { MongoClient, type ClientSession } from "mongodb";
import { randomUUID } from "node:crypto";
import { databaseConfig } from "../config.ts";
import { collections, type Tables } from "./models.ts";

export const version = "001_operations";
export function databaseClient() {
  const { uri, name, local } = databaseConfig();
  const client = new MongoClient(uri, {
    tls: !local,
    maxPoolSize: 8,
    maxIdleTimeMS: 45000,
    serverSelectionTimeoutMS: 4500,
    connectTimeoutMS: 4500,
    socketTimeoutMS: 10000,
    waitQueueTimeoutMS: 4000,
    writeConcern: { w: "majority" },
  });
  return { client, tables: collections(client.db(name)) };
}
async function connect() {
  const connection = databaseClient();
  try {
    await connection.client.connect();
    if (!(await connection.tables.migrations.findOne({ _id: version })))
      throw new Error("Migration required");
    return connection;
  } catch {
    await connection.client.close();
    throw new Error("Storage unavailable");
  }
}
const shared: typeof globalThis & { dvMongo?: ReturnType<typeof connect> } = globalThis;
async function connection() {
  shared.dvMongo ??= connect().catch((error) => {
    delete shared.dvMongo;
    throw error;
  });
  return shared.dvMongo;
}
export async function tables() {
  return (await connection()).tables;
}
export async function transaction<Result>(
  write: (records: Tables, session: ClientSession) => Promise<Result>,
) {
  const { client, tables } = await connection();
  return client.withSession((session) =>
    session.withTransaction(() => write(tables, session), {
      readConcern: { level: "snapshot" },
      writeConcern: { w: "majority" },
      maxCommitTimeMS: 5000,
      timeoutMS: 12000,
    }),
  );
}
export async function logEvent(
  actorId: string | null,
  action: string,
  resourceId: string,
  session?: ClientSession,
) {
  await (
    await tables()
  ).events.insertOne(
    { _id: randomUUID(), actorId, action, resourceId, createdAt: new Date() },
    { session },
  );
}
export class OperationError extends Error {
  status: number;
  constructor(status: number, code: string) {
    super(code);
    this.status = status;
  }
}
export function reject(status: number, code: string): never {
  throw new OperationError(status, code);
}
