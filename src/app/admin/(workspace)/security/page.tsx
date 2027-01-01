import Link from "next/link";
import { account } from "@/server/admin/queries";
import { KeySettings } from "@/components/admin/identity";
import { dateLabel } from "@/components/admin/records";
export default async function Security() {
  const person = await account();
  return (
    <>
      <h1>Account &amp; security</h1>
      <section className="panel stack">
        <h2>{person.name}</h2>
        <p>{person.email} · Owner</p>
        {person.lastLoginAt && <p>Last sign-in {dateLabel(person.lastLoginAt)}</p>}
        <p>
          Sessions expire after 30 minutes. Sign in again before sensitive changes if
          more than 10 minutes have passed.
        </p>
        <Link href="/admin/login">Sign in again</Link>
      </section>
      <section className="panel stack">
        <h2>Sign-in methods</h2>
        <p>
          Use your password with an authenticator code or single-use recovery code. A
          passkey lets you sign in with your device’s screen lock.
        </p>
        <KeySettings registered={person.hasKey} />
      </section>
    </>
  );
}
