import Link from "next/link";
import { notFound } from "next/navigation";
import { z } from "zod";
import { projectEditor } from "@/server/admin/projects";
import { ProjectEditor } from "@/components/admin/project-editor";
import { ProjectArticle } from "@/components/public/project-article";
export default async function EditPage({
  params,
  searchParams,
}: PageProps<"/admin/projects/[id]">) {
  const input = await projectEditor((await params).id);
  const query = z
    .strictObject({
      preview: z.literal("1").optional(),
      saved: z.literal("1").optional(),
    })
    .safeParse(await searchParams);
  if (!query.success) notFound();
  if (query.data.preview && input.project)
    return (
      <>
        <Link href="/admin/projects">Back to projects</Link>
        <ProjectArticle project={input.project} preview />
      </>
    );
  return (
    <>
      {query.data.saved && (
        <p role="status" className="notice">
          Project saved.
        </p>
      )}
      <ProjectEditor {...input} />
    </>
  );
}
