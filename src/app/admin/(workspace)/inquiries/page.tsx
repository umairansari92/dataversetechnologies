import { Filters } from "@/components/admin/filters";
import { inbox, type Search } from "@/server/admin/queries";
import { Pager, Leads } from "@/components/admin/records";
export default async function Inquiries({ searchParams }: { searchParams: Search }) {
  const { rows, total, params, query, expired } = await inbox(searchParams);
  return (
    <>
      <h1>Inquiries</h1>
      <Filters params={params} query={query} />
      {expired && <p role="alert">This search has expired. Please search again.</p>}
      <section className="panel">
        <Leads rows={rows} />
        <Pager params={params} total={total} />
      </section>
    </>
  );
}
