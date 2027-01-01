import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { EventLog, Lead } from "@/server/db/models";
import { pageSize } from "@/server/admin/queries";

export function dateLabel(value: Date) {
  return (
    value.toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
      timeZone: "UTC",
    }) + " UTC"
  );
}
export function Status({ value }: { value: string }) {
  return (
    <span className="tag" data-state={value}>
      {value.toLowerCase().replaceAll("_", " ")}
    </span>
  );
}
export function Leads({ rows }: { rows: Lead[] }) {
  return rows.length ? (
    <ul className="items">
      {rows.map((lead) => (
        <li key={lead._id}>
          <Link href={"/admin/inquiries/" + lead._id} className="record">
            <span>
              <strong>{lead.fullName}</strong>
              <small>{lead.email}</small>
            </span>
            <span>
              {lead.interest}
              <small>{dateLabel(lead.createdAt)}</small>
            </span>
            <Status value={lead.status} />
            <ArrowUpRight />
          </Link>
        </li>
      ))}
    </ul>
  ) : (
    <p className="empty">No inquiries to show.</p>
  );
}
export function Events({ rows }: { rows: (EventLog & { title?: string })[] }) {
  return rows.length ? (
    <ol className="items">
      {rows.map((event) => (
        <li key={event._id} className="event">
          <div>
            <strong>{event.title || event.action.replaceAll(/[._]/g, " ")}</strong>
            <small>
              {event.title
                ? event.action.replaceAll(".", " ")
                : event.actorId
                  ? "Owner"
                  : "System or visitor"}
            </small>
          </div>
          <small>{dateLabel(event.createdAt)}</small>
        </li>
      ))}
    </ol>
  ) : (
    <p className="empty">No recent activity.</p>
  );
}
type Query = {
  page: number;
  q?: string;
  search?: string;
  sort?: string;
  status?: string;
  date?: string;
  delivery?: string;
};
export function Pager({ params, total }: { params: Query; total: number }) {
  function link(page: number) {
    const query = new URLSearchParams();
    for (const [key, value] of Object.entries(params))
      if (value) query.set(key, String(value));
    query.set("page", String(page));
    return "?" + query;
  }
  return (
    <div className="bar">
      <small>
        {total} {total === 1 ? "record" : "records"}
      </small>
      <div className="spacer" />
      {params.page > 1 && <Link href={link(params.page - 1)}>Previous</Link>}
      <span>Page {params.page}</span>
      {total > params.page * pageSize && <Link href={link(params.page + 1)}>Next</Link>}
    </div>
  );
}
