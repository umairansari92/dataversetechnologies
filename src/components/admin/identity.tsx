"use client";
import { useState, type FormEvent } from "react";
import { KeyRound, ArrowRight } from "lucide-react";
import { change, passkey, errorText } from "./actions";
export function Login() {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  async function enter(event?: FormEvent<HTMLFormElement>) {
    event?.preventDefault();
    if (pending) return;
    setPending(true);
    setError("");
    try {
      if (event)
        await change(
          "session/login",
          Object.fromEntries(new FormData(event.currentTarget)),
        );
      else await passkey();
      location.replace("/admin");
    } catch (issue) {
      setError(
        event
          ? errorText(issue)
          : "Passkey sign-in didn’t finish. Try again or use your password.",
      );
      setPending(false);
    }
  }
  return (
    <form method="post" className="stack" onSubmit={enter}>
      <label>
        Email address
        <input
          name="email"
          type="email"
          autoComplete="username"
          required
          maxLength={254}
        />
      </label>
      <label>
        Password
        <input
          name="password"
          type="password"
          autoComplete="current-password"
          required
          maxLength={128}
        />
      </label>
      <label>
        Authenticator or recovery code
        <input
          name="code"
          autoComplete="one-time-code"
          pattern="[0-9]{6}|[a-f0-9]{32}"
          maxLength={32}
          required
          spellCheck={false}
        />
      </label>
      {error && <p role="alert">{error}</p>}
      <button className="solid" disabled={pending}>
        {pending ? "Signing in…" : "Sign in"} <ArrowRight />
      </button>
      <button type="button" disabled={pending} onClick={() => enter()}>
        <KeyRound />
        Use a passkey
      </button>
    </form>
  );
}
export function KeySettings({ registered }: { registered: boolean }) {
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  async function update() {
    if (registered && !confirm("Remove this passkey and sign out on all devices?"))
      return;
    setPending(true);
    try {
      if (registered) await change("session/remove-key", {});
      else await passkey(true);
      location.replace(registered ? "/admin/login" : "/admin/security");
    } catch (issue) {
      setError(errorText(issue));
      setPending(false);
    }
  }
  return (
    <div className="stack">
      <button disabled={pending} onClick={update}>
        <KeyRound />
        {registered ? "Remove passkey" : "Register a passkey"}
      </button>
      {error && <p role="alert">{error}</p>}
    </div>
  );
}
