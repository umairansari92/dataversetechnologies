import type { NextRequest } from "next/server";
import { mutate } from "@/server/bff/admin";
import { success } from "@/server/bff/operations";
import { manageLead } from "@/server/admin/leads";
export async function POST(
  request: NextRequest,
  context: RouteContext<"/api/admin/inquiries/[id]">,
) {
  const { id } = await context.params;
  return mutate(request, "inquiries", async (body, token) => {
    await manageLead(id, body, token);
    return success({ updated: true });
  });
}
