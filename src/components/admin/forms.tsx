"use client";
import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { inquiryStates, type defaults } from "@/lib/cms";
import { change, errorText } from "./actions";

function useUpdate() {
  const router = useRouter();
  const [status, setStatus] = useState(""),
    [error, setError] = useState(""),
    [pending, setPending] = useState(false);
  async function submit(
    url: string,
    body: unknown,
    notice: string,
    reset?: () => void,
  ) {
    if (pending) return;
    setPending(true);
    setError("");
    setStatus("");
    try {
      await change(url, body);
      setStatus(notice);
      reset?.();
      router.refresh();
    } catch (error) {
      setError(errorText(error));
    } finally {
      setPending(false);
    }
  }
  return {
    submit,
    pending,
    feedback: (
      <>
        {error && (
          <p role="alert">
            {error} <a href="/admin/login">Sign in again</a>
          </p>
        )}
        {status && <p role="status">{status}</p>}
      </>
    ),
  };
}
export function FollowUp({
  id,
  revision,
  status,
  retry,
}: {
  id: string;
  revision: number;
  status: string;
  retry: boolean;
}) {
  const { pending, submit, feedback } = useUpdate();
  const path = "inquiries/" + id;
  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    submit(
      path,
      {
        action: "update",
        revision,
        status: fields.get("status"),
        note: fields.get("note"),
      },
      "Inquiry updated.",
      () => {
        const note = form.elements.namedItem("note");
        if (note instanceof HTMLTextAreaElement) note.value = "";
      },
    );
  }
  return (
    <form method="post" className="stack" onSubmit={save}>
      <label>
        Status
        <select name="status" defaultValue={status} key={status}>
          {inquiryStates.map((state) => (
            <option key={state} value={state}>
              {state.toLowerCase().replaceAll("_", " ")}
            </option>
          ))}
        </select>
      </label>
      <label>
        Private note
        <textarea
          name="note"
          rows={4}
          maxLength={1200}
          placeholder="What needs to happen next?"
        />
      </label>
      <button className="solid" disabled={pending}>
        Save changes
      </button>
      {retry && (
        <button
          type="button"
          disabled={pending}
          onClick={() =>
            submit(
              path,
              { action: "retry" },
              "Notification accepted by email provider.",
            )
          }
        >
          Retry notification
        </button>
      )}
      {feedback}
    </form>
  );
}
export function Preferences({ preferences }: { preferences: typeof defaults }) {
  const { pending, submit, feedback } = useUpdate();
  return (
    <form
      method="post"
      className="panel stack"
      onSubmit={(event) => {
        event.preventDefault();
        const fields = new FormData(event.currentTarget);
        submit(
          "settings",
          {
            notifications: fields.has("notifications"),
            featuredLimit: Number(fields.get("featuredLimit")),
          },
          "Preferences saved.",
        );
      }}
    >
      <h2>Preferences</h2>
      <label>
        Featured projects on the homepage
        <select name="featuredLimit" defaultValue={preferences.featuredLimit}>
          {[1, 2, 3, 4].map((count) => (
            <option key={count}>{count}</option>
          ))}
        </select>
      </label>
      <label className="check">
        <input
          type="checkbox"
          defaultChecked={preferences.notifications}
          name="notifications"
        />
        Email me about new inquiries
      </label>
      <p>Inquiries stay in your inbox even when notifications are off.</p>
      <button className="solid" disabled={pending}>
        Save preferences
      </button>
      {feedback}
    </form>
  );
}
