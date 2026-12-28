import { validateDraft } from "@/server/draft-validation";

export async function POST(request: Request) {
  return validateDraft(request);
}
