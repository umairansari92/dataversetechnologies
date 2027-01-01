import Link from "next/link";
import { workspaceEnabled } from "@/server/config";
import { BrandMark } from "@/components/layout/brand-mark";
import { Login } from "@/components/admin/identity";
import { ThemeSwitch } from "@/components/layout/theme-switch";
export default function LoginPage() {
  const available = workspaceEnabled();
  return (
    <main id="main-content" className="login">
      <div className="panel stack">
        <div className="row">
          <BrandMark />
          <ThemeSwitch />
        </div>
        <div>
          <h1>{available ? "Sign in" : "Admin workspace"}</h1>
          <p>Private workspace for DataVerse Technologies.</p>
        </div>
        {available ? (
          <Login />
        ) : (
          <div className="stack">
            <p>Sign-in is unavailable while the workspace is being set up.</p>
            <Link className="action primary" href="/">
              Return to the website
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}
