"use client";
export function errorText(error: unknown) {
  return error instanceof Error
    ? error.message
    : "Something went wrong. Please try again.";
}
export async function change(
  path: string,
  body: unknown,
  method: "POST" | "DELETE" = "POST",
) {
  let response: Response;
  try {
    response = await fetch("/api/admin/" + path, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(25000),
    });
  } catch {
    throw Error("Couldn’t confirm that change. Refresh before retrying.");
  }
  const result = await response.json().catch(() => null);
  if (!response.ok || result?.success !== true) {
    if (response.status === 401 && !path.startsWith("session/")) {
      location.replace("/admin/login");
      throw Error("Sign in again.");
    }
    const messages: Record<string, string> = {
      INVALID_LOGIN: "Check your sign-in details and try again.",
      REAUTHENTICATE: "Please sign in again to confirm this change.",
      STALE_RECORD: "This record has changed. Reload it before saving.",
      DELIVERY_UNCONFIRMED:
        "Email delivery wasn’t confirmed. The inquiry is still saved.",
      RATE_LIMITED: "Too many attempts. Try again later.",
      INVALID_KEY: "Couldn’t verify your passkey.",
      INVALID_TITLE: "Include letters or numbers in the project title.",
      CONFLICT: "That record already exists. Check your project title.",
      VALIDATION_ERROR: "Check the fields and try again.",
      UNAVAILABLE: "This service is unavailable. Check your configuration.",
      INVALID_IMAGE: "Check your images and upload them again.",
    };
    throw Error(
      messages[result?.error?.code] ?? "Change not confirmed. Refresh and try again.",
    );
  }
  return result.data;
}
export async function passkey(register = false) {
  const { startRegistration, startAuthentication } =
    await import("@simplewebauthn/browser");
  const { id, options } = await change(
    register ? "session/register" : "session/challenge",
    {},
  );
  const credential = register
    ? await startRegistration({ optionsJSON: options })
    : await startAuthentication({ optionsJSON: options });
  await change(register ? "session/save-key" : "session/verify-key", {
    id,
    credential,
  });
}
