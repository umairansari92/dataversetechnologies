import { after } from "next/server";
import { jsonRequest } from "@/server/bff/request";
import { clientAddress, operationFailure, success } from "@/server/bff/operations";
import { recordInquiry } from "@/server/services/intake";
import { deliver } from "@/server/integrations/notifications";
export async function POST(request: Request) {
  try {
    const candidate = await jsonRequest(request, "inquiries", 12);
    if (candidate instanceof Response) return candidate;
    const id = await recordInquiry(candidate, clientAddress(request));
    if (id)
      after(async () => {
        try {
          await deliver(id);
        } catch {
          console.error(JSON.stringify({ event: "delivery.deferred" }));
        }
      });
    return success({ received: true }, id ? 201 : 200);
  } catch (error) {
    return operationFailure(error);
  }
}
