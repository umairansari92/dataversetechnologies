import "server-only";
import { z } from "zod";
import { checkInquiry, limits } from "@/lib/inquiry";

const draftSchema = z.strictObject({
  fullName: z.string().max(limits.fullName),
  email: z.string().max(limits.email),
  mobileNumber: z.string().max(limits.mobileNumber).default(""),
  company: z.string().max(limits.company),
  interest: z.string().max(limits.interest),
  budget: z.string().max(limits.budget),
  description: z.string().max(limits.description),
  website: z.literal(""),
});

// The backend accepts unknown input even when invoked without an HTTP handler.
export function validInquiry(candidate: unknown) {
  const result = draftSchema.safeParse(candidate);
  return result.success && checkInquiry(result.data).ok;
}
