import { Shell } from "@/components/admin/shell";
import { protectedData } from "@/server/admin/guard";
export default async function Workspace({ children }: { children: React.ReactNode }) {
  await protectedData("overview");
  return <Shell>{children}</Shell>;
}
