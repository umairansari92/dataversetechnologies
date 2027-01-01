import "server-only";
import nodemailer from "nodemailer";
import { z } from "zod";

export class UnconfirmedDelivery extends Error {}

export async function sendGmail(
  account: { from: string; to: string; key: string },
  inquiryId: string,
  subject: string,
  text: string,
) {
  const { from, to, key } = account;
  const messageId =
    "<inquiry." + z.uuid().parse(inquiryId) + "@" + from.split("@").at(-1) + ">";
  const client = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    tls: { minVersion: "TLSv1.2", rejectUnauthorized: true },
    auth: { user: from, pass: key },
    connectionTimeout: 6000,
    greetingTimeout: 6000,
    dnsTimeout: 5000,
    socketTimeout: 10000,
    disableFileAccess: true,
    disableUrlAccess: true,
  });
  try {
    const result = await client.sendMail({ from, to, subject, text, messageId });
    if (result.accepted.length !== 1 || result.rejected.length > 0)
      throw new UnconfirmedDelivery();
    return messageId;
  } catch (error) {
    // Only retry a definite rejection or a failure before submission.
    const failure = z
      .object({
        code: z.string().optional(),
        responseCode: z.number().optional(),
      })
      .safeParse(error);
    if (failure.success) {
      const { code, responseCode } = failure.data;
      if (
        (responseCode && responseCode >= 400 && responseCode < 600) ||
        code === "EAUTH" ||
        code === "EDNS" ||
        code === "ECONNECTION"
      )
        throw Error("Email provider rejected notification");
    }
    throw new UnconfirmedDelivery("Email delivery could not be confirmed");
  } finally {
    client.close();
  }
}
