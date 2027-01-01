import "server-only";
import { connect } from "node:tls";
import { scanConfig } from "../config.ts";

// INSTREAM uses network-order lengths and a zero-length terminator.
// Only an authenticated scanner's complete, positive verdict permits storage.
export async function scanImage(file: Buffer) {
  const config = scanConfig();
  return new Promise<boolean>((resolve, reject) => {
    const socket = connect({
      ...config,
      minVersion: "TLSv1.2",
      rejectUnauthorized: true,
    });
    const timer = setTimeout(() => socket.destroy(new Error("Scan timed out")), 7000);
    let reply = "";
    socket.once("secureConnect", () => {
      socket.write("zINSTREAM\0");
      for (let offset = 0; offset < file.length; offset += 65536) {
        const part = file.subarray(offset, offset + 65536);
        const size = Buffer.alloc(4);
        size.writeUInt32BE(part.length);
        socket.write(size);
        socket.write(part);
      }
      socket.write(Buffer.alloc(4));
    });
    socket.on("data", (chunk) => {
      reply += chunk.toString("ascii");
      if (reply.length > 1024 || reply.includes("\0")) socket.destroy();
    });
    socket.once("error", () => reject(new Error("Scanner unavailable")));
    socket.once("close", () => {
      clearTimeout(timer);
      if (reply === "stream: OK\0") resolve(true);
      else if (reply.endsWith(" FOUND\0")) resolve(false);
      else reject(new Error("Incomplete scan"));
    });
  });
}
