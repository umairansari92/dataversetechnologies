import { serviceDivisions } from "./site-config";

export const interests = [
  ...serviceDivisions.map(({ title }) => title),
  "Help me decide",
];
export const budgets = [
  "Under $2,000",
  "$2,000 to $5,000",
  "$5,000 to $10,000",
  "Above $10,000",
  "Let’s discuss",
];
export const limits = {
  fullName: 80,
  email: 254,
  mobileNumber: 32,
  company: 120,
  interest: 48,
  budget: 48,
  description: 900,
  website: 0,
};
export type Inquiry = Record<keyof typeof limits, string>;
export type Issues = Partial<Inquiry>;
const keys = Object.keys(limits);
function isInquiry(input: unknown): input is Inquiry {
  return (
    typeof input === "object" &&
    input !== null &&
    !Array.isArray(input) &&
    Object.keys(input).length === keys.length &&
    keys.every(
      (key) => Object.hasOwn(input, key) && typeof Reflect.get(input, key) === "string",
    )
  );
}
function safeText(text: string, multiline = false) {
  const value = multiline ? text.replaceAll("\n", "") : text;
  return value.isWellFormed() && !/[\p{Cc}\p{Zl}\p{Zp}\p{Bidi_Control}]/u.test(value);
}
function validMobileNumber(number: string) {
  const groups = number.replace(/\((\d+)\)/g, "$1");
  const digits = groups.replace(/\D/g, "");
  return (
    digits.length >= 7 && digits.length <= 15 && /^\+?\d+(?:[ .-]\d+)*$/.test(groups)
  );
}
function validEmail(email: string) {
  const [user, host, ...extra] = email.split("@");
  if (!user || !host || extra.length || user.length > 64 || host.length > 253)
    return false;
  const parts = host.split(".");
  return (
    !user.startsWith(".") &&
    !user.endsWith(".") &&
    !user.includes("..") &&
    /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+$/.test(user) &&
    parts.length > 1 &&
    parts.every(
      (label) => label.length <= 63 && /^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/i.test(label),
    ) &&
    /^[a-z]{2,63}$/i.test(parts.at(-1) ?? "")
  );
}

export function checkInquiry(
  input: unknown,
): { ok: false; errors: Issues } | { ok: true; inquiry: Inquiry } {
  if (!isInquiry(input) || input.website !== "")
    return { ok: false, errors: { website: "Please reload the page and try again." } };
  const inquiry = { ...input };
  const errors: Issues = {};
  for (const key of keys) {
    if (!isField(key)) continue;
    const normalized = input[key].normalize("NFC");
    if (!safeText(normalized, key === "description") || normalized.length > limits[key])
      errors[key] = "Shorten this field and check for hidden characters.";
    inquiry[key] = normalized.trim();
  }
  if (!/\p{L}/u.test(inquiry.fullName)) errors.fullName = "Enter your full name.";
  if (!validEmail(inquiry.email)) errors.email = "Enter a valid email address.";
  if (inquiry.mobileNumber && !validMobileNumber(inquiry.mobileNumber))
    errors.mobileNumber =
      "Enter a mobile number with 7 to 15 digits, or leave this field blank.";
  if (!interests.includes(inquiry.interest))
    errors.interest = "Choose a service or select Help me decide.";
  if (inquiry.budget && !budgets.includes(inquiry.budget))
    errors.budget = "Choose a budget from the list.";
  if (inquiry.description.length < 10 || !/[\p{L}\p{N}]/u.test(inquiry.description))
    errors.description = "Describe your project in at least 10 characters.";
  return Object.keys(errors).length ? { ok: false, errors } : { ok: true, inquiry };
}
function isField(name: string): name is keyof Inquiry {
  return Object.hasOwn(limits, name);
}
export function composeDraft(inquiry: Inquiry) {
  return [
    "Hello DataVerse,",
    "I’m " +
      inquiry.fullName +
      (inquiry.company ? " from " + inquiry.company : "") +
      ".",
    "Service interest: " + inquiry.interest,
    inquiry.budget && "Project budget (USD): " + inquiry.budget,
    inquiry.description,
    "You can reach me at " +
      inquiry.email +
      (inquiry.mobileNumber ? " or " + inquiry.mobileNumber : ""),
  ]
    .filter(Boolean)
    .join("\n\n");
}
