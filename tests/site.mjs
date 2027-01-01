import { createServer } from "node:http";
import { once } from "node:events";
import assert from "node:assert/strict";
import { after } from "node:test";
import next from "next";

// The test server is loopback only, even when run by a hosted build.
delete process.env.VERCEL;
const app = next({ dev: false, hostname: "127.0.0.1" });
await app.prepare();
const server = createServer(app.getRequestHandler());
server.listen(0, "127.0.0.1");
await once(server, "listening");
export const origin = "http://127.0.0.1:" + server.address().port;
after(async () => {
  server.close();
  await app.close();
  if (globalThis.dvMongo) await (await globalThis.dvMongo).client.close();
});

export async function pageHtml(path) {
  const response = await fetch(origin + path);
  assert.equal(response.status, 200, path);
  return response.text();
}
