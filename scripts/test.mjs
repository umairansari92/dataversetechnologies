// Always isolate tests. Never migrate or send requests using the developer's provider configuration.
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { randomBytes } from "node:crypto";
import { spawn } from "node:child_process";
import { createServer } from "node:net";
import { once } from "node:events";
import { MongoClient } from "mongodb";

const temporary = await mkdtemp(join(tmpdir(), "dv-tests-"));
const probe = createServer().listen(0, "127.0.0.1");
await once(probe, "listening");
const port = probe.address().port;
await new Promise((resolve) => probe.close(resolve));
const endpoint = "127.0.0.1:" + port;
const uri = "mongodb://" + endpoint + "/";
const environment = {
  ...process.env,
  DATAVERSE_MODE: "active",
  MONGODB_URI: uri + "?replicaSet=dvtest",
  MONGODB_DATABASE: "dvtest",
  MFA_ENCRYPTION_KEY: randomBytes(32).toString("base64"),
  CRON_SECRET: randomBytes(32).toString("hex"),
  VERCEL: "",
};
environment.PROJECT_IMAGE_MAX_BYTES = String(2 * 1024 * 1024);
environment.TEST_OWNER_PASSWORD = randomBytes(32).toString("hex");
environment.TEST_OTP = randomBytes(20).toString("hex");
environment.TEST_RECOVERY = randomBytes(16).toString("hex");
for (const key of [
  "GMAIL_USER",
  "GMAIL_APP_PASSWORD",
  "RESEND_API_KEY",
  "RESEND_FROM_EMAIL",
  "CONTACT_NOTIFICATION_EMAIL",
  "CLOUDINARY_API_KEY",
  "CLOUDINARY_API_SECRET",
  "NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME",
])
  environment[key] = "";
async function run(args) {
  const command = spawn(process.execPath, args, { env: environment, stdio: "inherit" });
  const [status] = await once(command, "exit");
  if (status !== 0) throw new Error("Failed " + args.join(" "));
}
const replica = spawn(
  process.env.MONGOD_PATH || "mongod",
  [
    "--dbpath",
    temporary,
    "--port",
    String(port),
    "--bind_ip",
    "127.0.0.1",
    "--replSet",
    "dvtest",
    "--nounixsocket",
    "--setParameter",
    "diagnosticDataCollectionEnabled=false",
    "--wiredTigerCacheSizeGB",
    "0.25",
    "--logpath",
    join(temporary, "db.log"),
  ],
  { stdio: "inherit" },
);
const client = new MongoClient(uri, {
  directConnection: true,
  serverSelectionTimeoutMS: 10000,
});
try {
  await once(replica, "spawn");
  await client.db("admin").command({
    replSetInitiate: { _id: "dvtest", members: [{ _id: 0, host: endpoint }] },
  });
  const primary = new MongoClient(environment.MONGODB_URI, {
    serverSelectionTimeoutMS: 15000,
  });
  try {
    await primary.connect();
  } finally {
    await primary.close();
  }
  await run(["--conditions=react-server", "scripts/migrate.mjs"]);
  await run(["--conditions=react-server", "scripts/migrate.mjs"]);
  await run(["--conditions=react-server", "tests/prepare.mjs"]);
  await run(["--conditions=react-server", "--test", "tests/services.integration.mjs"]);
  await run(["--test", "tests/*.test.mjs"]);
} finally {
  await client.close();
  if (replica.pid && replica.exitCode === null) {
    replica.kill();
    await once(replica, "exit");
  }
  await rm(temporary, { recursive: true, force: true });
}
