"use client";
export default function AdminError({ reset }: { reset: () => void }) {
  return (
    <div className="panel stack" role="alert">
      <h1>Workspace unavailable</h1>
      <p>Check the database connection and try again.</p>
      <button onClick={reset}>Try again</button>
    </div>
  );
}
