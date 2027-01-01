import {
  databaseConfig,
  encryptionKey,
  mailConfig,
  cloudConfig,
  scanConfig,
  imageLimit,
} from "../src/server/config.ts";
import { tables } from "../src/server/db/index.ts";

const checks = {
  "Atlas connection configuration": () => !databaseConfig().local,
  "MFA encryption key": () => !!encryptionKey(),
  "Notification settings": () => mailConfig().success,
  "Cloudinary settings": () => !!cloudConfig() && !!imageLimit(),
  "Scanner settings": () => !!scanConfig(),
  "Maintenance token": () => process.env.CRON_SECRET?.length >= 32,
  "Canonical HTTPS address": () =>
    new URL(process.env.NEXT_PUBLIC_SITE_URL).protocol === "https:",
  "Migration and active owner": async () =>
    !!(await (
      await tables()
    ).users.findOne({ active: true, role: "owner" }, { projection: { _id: 1 } })),
};
try {
  for (const [label, check] of Object.entries(checks)) {
    let ready;
    try {
      ready = await check();
    } catch {
      ready = false;
    }
    console.log(ready ? "Ready" : "Missing or unavailable", label);
    if (!ready) process.exitCode = 1;
  }
} finally {
  if (globalThis.dvMongo) await (await globalThis.dvMongo).client.close();
}
