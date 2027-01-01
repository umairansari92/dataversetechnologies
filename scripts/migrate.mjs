import { databaseClient, version } from "../src/server/db/index.ts";
async function migrate() {
  const { client, tables } = databaseClient();
  try {
    await client.connect();
    const hello = await client.db().command({ hello: 1 });
    if (!hello.setName && hello.msg !== "isdbgrid") throw Error("Replica set required");
    for (const collection of Object.values(tables)) {
      try {
        await collection.createIndex({ _id: 1 });
      } catch (error) {
        if (error.code !== 68) throw error;
      }
    }
    await tables.users.createIndex({ email: 1 }, { unique: true });
    await tables.users.createIndex(
      { role: 1 },
      { unique: true, partialFilterExpression: { role: "owner" } },
    );
    await tables.sessions.createIndex({ actorId: 1 });
    for (const collection of [
      tables.sessions,
      tables.limits,
      tables.challenges,
      tables.searches,
      tables.duplicates,
    ])
      await collection.createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 });
    await tables.projects.createIndex({ slug: 1 }, { unique: true });
    await tables.projects.createIndex({ status: 1, displayOrder: 1, _id: 1 });
    await tables.projects.createIndex({
      status: 1,
      isFeatured: 1,
      displayOrder: 1,
      _id: 1,
    });
    await tables.projects.createIndex({ updatedAt: -1, _id: 1 });
    await tables.assets.createIndex({ publicId: 1 }, { unique: true });
    await tables.assets.createIndex({ projectId: 1, state: 1 });
    await tables.assets.createIndex({ state: 1, nextAttempt: 1 });
    await tables.leads.createIndex({ status: 1, createdAt: -1, _id: -1 });
    await tables.leads.createIndex({ createdAt: -1, _id: -1 });
    await tables.leads.createIndex({ email: 1 });
    await tables.deliveries.createIndex({ status: 1, nextAttempt: 1 });
    await tables.events.createIndex({ createdAt: -1, _id: -1 });
    await tables.events.createIndex({ resourceId: 1, createdAt: -1 });
    await tables.migrations.updateOne(
      { _id: version },
      { $setOnInsert: { createdAt: new Date() } },
      { upsert: true },
    );
    console.log("Operations schema ready", version);
  } finally {
    await client.close();
  }
}
migrate().catch(() => {
  console.error("Migration failed. Check replica set, credentials and indexes.");
  process.exitCode = 1;
});
