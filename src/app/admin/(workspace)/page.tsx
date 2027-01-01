import Link from "next/link";
import { overview } from "@/server/admin/queries";
import { Events, Leads } from "@/components/admin/records";

function Metrics({
  rows,
  title,
  states,
  href,
}: {
  rows: { _id: string; count: number }[];
  title: string;
  states: string[];
  href: string;
}) {
  return (
    <section className="panel summary">
      <Link href={href}>{title}</Link>
      <strong>{rows.reduce((sum, row) => sum + row.count, 0)}</strong>
      <div className="bar">
        {states.map((state) => (
          <Link key={state} href={href + "?status=" + state}>
            {rows.find((row) => row._id === state)?.count ?? 0}{" "}
            {state.toLowerCase().replaceAll("_", " ")}
          </Link>
        ))}
      </div>
    </section>
  );
}
export default async function Dashboard() {
  const { portfolio, inbox, latest, activity, failures } = await overview();
  return (
    <>
      <div className="row">
        <h1>Overview</h1>
        <Link className="solid" href="/admin/projects/new">
          New project
        </Link>
      </div>
      <div className="columns">
        <Metrics
          title="Total inquiries"
          rows={inbox}
          href="/admin/inquiries"
          states={["NEW", "IN_PROGRESS"]}
        />
        <Metrics
          title="Total projects"
          rows={portfolio}
          href="/admin/projects"
          states={["published", "draft"]}
        />
      </div>
      {failures > 0 && (
        <Link className="notice" href="/admin/inquiries?delivery=attention">
          {failures} email{" "}
          {failures === 1 ? "notification needs" : "notifications need"} attention.
          Review inquiries
        </Link>
      )}
      <section className="panel">
        <div className="row">
          <h2>Recent inquiries</h2>
          <Link href="/admin/inquiries">View inbox</Link>
        </div>
        <Leads rows={latest} />
      </section>
      <section className="panel">
        <div className="row">
          <h2>Project activity</h2>
          <Link href="/admin/activity">All activity</Link>
        </div>
        <Events rows={activity} />
      </section>
    </>
  );
}
