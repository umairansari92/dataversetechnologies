import { history, type Search } from "@/server/admin/queries";
import { Events, Pager } from "@/components/admin/records";
export default async function Activity({ searchParams }: { searchParams: Search }) {
  const { rows, total, params } = await history(searchParams);
  return (
    <>
      <h1>Activity logs</h1>
      <section className="panel">
        <Events rows={rows} />
        <Pager params={params} total={total} />
      </section>
    </>
  );
}
