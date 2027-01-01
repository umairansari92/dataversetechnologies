import Link from "next/link";
import { leadDetail } from "@/server/admin/queries";
import { FollowUp } from "@/components/admin/forms";
import { Events, Status, dateLabel } from "@/components/admin/records";
export default async function Inquiry({ params }: { params: Promise<{ id: string }> }) {
  const { lead, delivery, events } = await leadDetail((await params).id);
  return (
    <>
      <Link href="/admin/inquiries">Back to inquiries</Link>
      <div className="row">
        <h1>{lead.fullName}</h1>
        <Status value={lead.status} />
      </div>
      <div className="columns detail">
        <div className="stack">
          <section className="panel stack">
            <h2>{lead.interest}</h2>
            <small>{dateLabel(lead.createdAt)}</small>
            <div className="linebreak">{lead.description}</div>
            <dl>
              {[
                ["Business email", lead.email],
                ["Mobile", lead.mobileNumber],
                ["Company", lead.company],
                ["Budget", lead.budget],
                ["Source", lead.source],
              ].map(
                ([name, value]) =>
                  value && (
                    <div key={name}>
                      <dt>{name}</dt>
                      <dd>{value}</dd>
                    </div>
                  ),
              )}
            </dl>
          </section>
          <section className="panel stack">
            <h2>Private notes</h2>
            {!lead.notes.length && <p>No notes yet.</p>}
            {lead.notes.map((note) => (
              <div key={note.at.toISOString()}>
                <small>{dateLabel(note.at)}</small>
                <p className="linebreak">{note.text}</p>
              </div>
            ))}
          </section>
        </div>
        <section className="panel stack">
          <h2>Follow-up</h2>
          <p>
            Owner notification ·{" "}
            {delivery?.status === "sent"
              ? "accepted"
              : (delivery?.status ?? "unavailable")}
          </p>
          {delivery && (
            <small>
              Attempts {delivery.attempts}
              {delivery.lastAttemptAt && " · " + dateLabel(delivery.lastAttemptAt)}
            </small>
          )}
          {delivery?.status === "uncertain" && (
            <p>
              Check the provider log before contacting the client. Automatic retries
              have stopped.
            </p>
          )}
          <FollowUp
            id={lead._id}
            status={lead.status}
            revision={lead.revision}
            retry={
              !!delivery &&
              ["failed", "pending"].includes(delivery.status) &&
              lead.status !== "SPAM"
            }
          />
        </section>
      </div>
      <section className="panel">
        <h2>Activity</h2>
        <Events rows={events} />
      </section>
    </>
  );
}
