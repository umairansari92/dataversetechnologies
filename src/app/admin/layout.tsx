import type { Metadata } from "next";
import "./workspace.css";
export const metadata: Metadata = {
  title: "Workspace",
  robots: { index: false, follow: false },
  alternates: { canonical: null },
};
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <div className="office">{children}</div>;
}
