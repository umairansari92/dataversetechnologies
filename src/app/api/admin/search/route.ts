import type { NextRequest } from "next/server";
import { randomUUID } from "node:crypto";
import { z } from "zod";
import { textField } from "@/lib/cms";
import { mutate } from "@/server/bff/admin";
import { success } from "@/server/bff/operations";
import { reject } from "@/server/db";
import { authorizedWrite } from "@/server/security/owner";

// Keep visitor names and addresses out of URL history and request logs.
export function POST(request: NextRequest) {
  return mutate(request, "inquiries", async (body, token) => {
    const search = z
      .strictObject({ q: textField(80).refine((value) => !!value) })
      .safeParse(body);
    if (!search.success) reject(422, "VALIDATION_ERROR");
    const id = randomUUID();
    await authorizedWrite(token, "inquiries", async (records, session, actorId) => {
      await records.searches.insertOne(
        {
          _id: id,
          actorId,
          query: search.data.q,
          expiresAt: new Date(Date.now() + 600000),
        },
        { session },
      );
    });
    return success({ id });
  });
}
