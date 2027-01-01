import { notFound } from "next/navigation";
import { publishedProject } from "@/server/services/portfolio";

// Resolve visibility before the nested loading boundary commits a streamed 200.
export default async function Profile({
  params,
  children,
}: LayoutProps<"/portfolio/[slug]">) {
  if (!(await publishedProject((await params).slug))) notFound();
  return children;
}
