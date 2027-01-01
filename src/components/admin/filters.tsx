"use client";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { inquiryStates, projectStates } from "@/lib/cms";
import { change, errorText } from "./actions";
export function Filters({
  params,
  projects = false,
  query = "",
}: {
  params: {
    q?: string;
    delivery?: string;
    page: number;
    status?: string;
    date?: string;
    sort?: string;
  };
  query?: string;
  projects?: boolean;
}) {
  const router = useRouter();
  const [issue, setIssue] = useState("");
  const [pending, setPending] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const fields = new FormData(event.currentTarget);
    const query = String(fields.get("q") ?? "").trim();
    fields.delete("q");
    const params = new URLSearchParams();
    for (const [key, value] of fields) if (value) params.set(key, String(value));
    setPending(true);
    setIssue("");
    try {
      if (query) {
        if (projects) params.set("q", query);
        else {
          const result = await change("search", { q: query });
          params.set("search", result.id);
        }
      }
      router.push(
        "/admin/" + (projects ? "projects" : "inquiries") + "?" + params.toString(),
      );
    } catch (issue) {
      setIssue(errorText(issue));
    } finally {
      setPending(false);
    }
  }
  return (
    <form
      method="post"
      onSubmit={submit}
      className="filters"
      key={JSON.stringify(params)}
    >
      {issue && <p role="alert">{issue}</p>}
      {params.delivery && (
        <label className="check">
          <input name="delivery" type="checkbox" value="attention" defaultChecked />
          Email issues
        </label>
      )}
      <label>
        Search
        <input
          name="q"
          type="search"
          maxLength={80}
          placeholder={projects ? "Project title" : "Name or email"}
          defaultValue={params.q ?? query}
        />
      </label>
      <label>
        Status
        <select name="status" defaultValue={params.status}>
          <option value="">All statuses</option>
          {(projects ? projectStates : inquiryStates).map((state) => (
            <option key={state} value={state}>
              {state.toLowerCase().replaceAll("_", " ")}
            </option>
          ))}
        </select>
      </label>
      {!projects && (
        <label>
          Date (UTC)
          <input name="date" type="date" defaultValue={params.date} />
        </label>
      )}
      <label>
        Sort by
        <select name="sort" defaultValue={params.sort}>
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
          {projects && <option value="order">Display order</option>}
        </select>
      </label>
      <button disabled={pending}>Apply</button>
      <Link href={projects ? "/admin/projects" : "/admin/inquiries"}>Clear</Link>
    </form>
  );
}
