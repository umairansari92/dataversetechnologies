import "server-only";
import { failure, jsonRequest } from "./bff/request";
import { acceptsInquiries } from "./config";
import { validInquiry } from "./services/inquiries";

export async function validateDraft(request: Request) {
  try {
    const candidate = await jsonRequest(request, "draft", 15);
    if (candidate instanceof Response) return candidate;
    if (!validInquiry(candidate)) return failure(422, "VALIDATION_ERROR");
    return Response.json(
      { success: true, data: { valid: true } },
      {
        headers: {
          "Cache-Control": "no-store",
          "X-Inquiry-Delivery": acceptsInquiries() ? "direct" : "manual",
        },
      },
    );
  } catch {
    console.error(JSON.stringify({ event: "draft.validation_failed" }));
    return failure(500, "REQUEST_FAILED");
  }
}
