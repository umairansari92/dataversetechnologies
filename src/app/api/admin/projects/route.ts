import { after, type NextRequest } from "next/server";
import { revalidatePath } from "next/cache";
import { mutate } from "@/server/bff/admin";
import { success } from "@/server/bff/operations";
import { saveProject, deleteProject } from "@/server/admin/projects";
import { cleanAssets } from "@/server/services/cleanup";

async function update(request: NextRequest, deleting = false) {
  return mutate(request, deleting ? "delete" : "projects", async (body, token) => {
    const result = deleting
      ? await deleteProject(body, token)
      : await saveProject(body, token);
    for (const path of ["/", "/portfolio", "/portfolio/" + result.slug, "/sitemap.xml"])
      revalidatePath(path);
    after(async () => {
      try {
        await cleanAssets();
      } catch {
        console.error(JSON.stringify({ event: "cleanup.deferred" }));
      }
    });
    return success(result);
  });
}
export function POST(request: NextRequest) {
  return update(request);
}
export function DELETE(request: NextRequest) {
  return update(request, true);
}
