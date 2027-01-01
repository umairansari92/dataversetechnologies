import { settings } from "@/server/admin/queries";
import { Preferences } from "@/components/admin/forms";
export default async function Settings() {
  const { preferences, services } = await settings();
  return (
    <>
      <h1>Settings</h1>
      <Preferences preferences={preferences} />
      <section className="panel stack">
        <h2>Integrations</h2>
        <p>
          These checks show which settings are present. They don’t confirm a live
          connection.
        </p>
        {services.map(([service, configured]) => (
          <div className="row" key={service}>
            <span>{service}</span>
            <strong>{configured ? "Configured" : "Missing"}</strong>
          </div>
        ))}
      </section>
    </>
  );
}
