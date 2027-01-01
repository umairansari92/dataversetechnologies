import { BrandMark } from "@/components/layout/brand-mark";
import { Login } from "@/components/admin/identity";
import { ThemeSwitch } from "@/components/layout/theme-switch";
export default function LoginPage() {
  return (
    <main id="main-content" className="login">
      <div className="panel stack">
        <div className="row">
          <BrandMark />
          <ThemeSwitch />
        </div>
        <div>
          <h1>Sign in</h1>
          <p>Private workspace for DataVerse Technologies.</p>
        </div>
        <Login />
      </div>
    </main>
  );
}
