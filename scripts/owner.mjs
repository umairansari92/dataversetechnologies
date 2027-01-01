import { createInterface } from "node:readline/promises";
import { stdin, stdout } from "node:process";
import { Writable } from "node:stream";
import { enrollment, provision } from "../src/server/security/credentials.ts";
import { tables, transaction, logEvent } from "../src/server/db/index.ts";
async function main() {
  if (!stdin.isTTY || !stdout.isTTY) throw Error("Interactive terminal required");
  const terminal = createInterface({
    input: stdin,
    output: new Writable({
      write(_chunk, _encoding, done) {
        done();
      },
    }),
    terminal: true,
    historySize: 0,
  });
  async function ask(prompt) {
    stdout.write(prompt);
    const value = await terminal.question("");
    stdout.write("\n");
    return value;
  }
  try {
    const action = process.argv[2];
    const existing = await (await tables()).users.findOne({ role: "owner" });
    if (action === "disable" || action === "enable") {
      if (!existing || (await ask("Confirm owner email: ")) !== existing.email)
        throw Error("Unknown owner");
      await transaction(async (records, session) => {
        await records.users.updateOne(
          { _id: existing._id },
          {
            $set: { active: action === "enable", updatedAt: new Date() },
            $inc: { revision: 1 },
          },
          { session },
        );
        await records.sessions.deleteMany({ actorId: existing._id }, { session });
        await logEvent(null, "owner." + action, existing._id, session);
      });
      console.log("Account updated. Sessions revoked.");
      return;
    }
    if (action !== "create" || existing) throw Error("Cannot provision");
    console.log("Private terminal only. Input is hidden.");
    const name = await ask("Name: "),
      email = await ask("Email: "),
      password = await ask("Password (15 to 128 characters): ");
    if (password !== (await ask("Confirm password: "))) throw Error("Mismatch");
    const generator = enrollment(email);
    stdout.write(
      "Add this setup key to your authenticator (TOTP, 30 seconds): " +
        generator.secret.base32 +
        "\n",
    );
    const codes = await provision(
      name,
      email,
      password,
      generator,
      await ask("Authenticator code: "),
    );
    stdout.write(
      "Keep these one-time recovery codes offline. They will not appear again.\n" +
        codes.join("\n") +
        "\n",
    );
  } finally {
    terminal.close();
  }
}
main()
  .catch(() => {
    console.error(
      "Owner operation failed. Check command, enrollment, account state and database.",
    );
    process.exitCode = 1;
  })
  .finally(async () => {
    if (globalThis.dvMongo) await (await globalThis.dvMongo).client.close();
  });
