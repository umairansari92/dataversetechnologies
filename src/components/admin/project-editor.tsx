"use client";
import { useState, useRef, type FormEvent } from "react";
import Link from "next/link";
import { projectInput, type ProjectView, slugOf } from "@/lib/cms";
import { Images } from "./images";
import { change, errorText } from "./actions";
import { ProjectArticle } from "@/components/public/project-article";

const fields = [
  ["title", "Project title", 96, true],
  ["category", "Category", 64],
  ["kind", "Project type", 64],
  ["liveUrl", "Live URL", 600, true],
  ["githubUrl", "GitHub URL", 600],
  ["linkedinUrl", "LinkedIn post URL", 600],
  ["seoTitle", "SEO title", 90],
  ["seoDescription", "SEO description", 200],
] as const;
export function ProjectEditor({
  project,
  limit,
}: {
  project: ProjectView | null;
  limit: number;
}) {
  const [images, setImages] = useState(project?.images ?? []);
  const [pending, setPending] = useState(false),
    [error, setError] = useState("");
  const [preview, setPreview] = useState<ProjectView | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [id] = useState(() => project?.id ?? crypto.randomUUID());
  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const fields = Object.fromEntries(new FormData(event.currentTarget));
    const list = (key: string) =>
      String(fields[key])
        .split("\n")
        .map((item) => item.trim())
        .filter(Boolean);
    const input = projectInput.safeParse({
      ...fields,
      id,
      revision: project?.revision ?? 0,
      isFeatured: !!fields.isFeatured,
      displayOrder: Number(fields.displayOrder),
      features: list("features"),
      technologies: list("technologies"),
      images: images.map(({ id, alt }) => ({ id, alt })),
    });
    if (!input.success) {
      setError(
        "Check " +
          input.error.issues.map((issue) => issue.path.join(" ")).join(", ") +
          ". Use HTTPS links, a GitHub profile or repository and a LinkedIn post.",
      );
      return;
    }
    const action =
      event.nativeEvent instanceof SubmitEvent
        ? event.nativeEvent.submitter?.getAttribute("value")
        : null;
    const data = input.data;
    if (action === "preview") {
      setError("");
      setPreview({ ...data, slug: project?.slug ?? slugOf(data.title), images });
      dialog.current?.showModal();
      return;
    }
    if (
      project &&
      (data.status !== project.status || project.status === "published") &&
      !confirm(
        data.status === "published"
          ? "Publish these changes to the public website?"
          : "Change publication status to " + data.status + "?",
      )
    )
      return;
    setPending(true);
    setError("");
    try {
      const result = await change("projects", data);
      location.replace("/admin/projects/" + result.id + "?saved=1");
    } catch (issue) {
      setError(errorText(issue));
      setPending(false);
    }
  }
  return (
    <>
      <Link href="/admin/projects">All projects</Link>
      <h1>{project ? "Edit project" : "New project"}</h1>
      {!project && (
        <p>
          Save the details as a draft first. Then add images and publish when you’re
          ready.
        </p>
      )}
      <form method="post" onSubmit={save}>
        <fieldset disabled={pending} className="stack">
          <div className="panel stack">
            <h2>Project details</h2>
            <div className="columns">
              {fields.map(([key, title, length, required]) => (
                <label key={key}>
                  {title}
                  {required ? " *" : ""}
                  <input
                    name={key}
                    type={key.endsWith("Url") ? "url" : "text"}
                    maxLength={length}
                    required={!!required}
                    defaultValue={project?.[key]}
                  />
                </label>
              ))}
            </div>
            <label>
              Tagline *
              <textarea
                name="tagline"
                required
                rows={2}
                maxLength={220}
                defaultValue={project?.tagline}
              />
            </label>
            <div className="columns">
              {(["features", "technologies"] as const).map((key) => (
                <label key={key}>
                  {key === "features" ? "Features" : "Technologies"} (one per line)
                  <textarea
                    rows={4}
                    name={key}
                    defaultValue={project?.[key].join("\n")}
                  />
                </label>
              ))}
            </div>
          </div>
          {project && (
            <Images
              id={id}
              limit={limit}
              images={images}
              update={setImages}
              busy={setPending}
            />
          )}
          <div className="panel stack">
            <h2>Publication</h2>
            <div className="columns">
              <label>
                Status
                <select defaultValue={project?.status ?? "draft"} name="status">
                  <option value="draft">Draft</option>
                  {project && (
                    <>
                      <option value="published">Published</option>
                      <option value="archived">Archived</option>
                    </>
                  )}
                </select>
              </label>
              <label>
                Display order
                <input
                  name="displayOrder"
                  type="number"
                  step="1"
                  min={0}
                  max={99999}
                  required
                  defaultValue={project?.displayOrder ?? 0}
                />
              </label>
            </div>
            <label className="check">
              <input
                type="checkbox"
                name="isFeatured"
                defaultChecked={project?.isFeatured}
              />
              Feature on homepage
            </label>
            {project && <small>Public path /portfolio/{project.slug}</small>}
            {error && (
              <p role="alert">
                {error}{" "}
                <Link href="/admin/login" target="_blank">
                  Sign in again
                </Link>
              </p>
            )}
            <div className="bar">
              <button className="solid" value="save">
                {pending ? "Working…" : project ? "Save changes" : "Save draft"}
              </button>
              <button value="preview">Preview</button>
            </div>
          </div>
        </fieldset>
      </form>
      <dialog ref={dialog} aria-label="Private project preview" className="peek">
        <button onClick={() => dialog.current?.close()}>Close preview</button>
        {preview && <ProjectArticle project={preview} preview />}
      </dialog>
    </>
  );
}
export function ProjectActions({ project }: { project: ProjectView }) {
  const [busy, setBusy] = useState(false),
    [error, setError] = useState("");
  async function run(deleting: boolean) {
    const status = project.status === "published" ? "draft" : "published";
    const action = deleting
      ? "Delete"
      : status === "published"
        ? "Publish"
        : "Unpublish";
    if (
      !confirm(
        action +
          " “" +
          project.title +
          "”?" +
          (deleting ? " Its images will be scheduled for deletion." : ""),
      )
    )
      return;
    setBusy(true);
    try {
      const { id, revision, images, slug, ...fields } = project;
      if (!slug) throw Error("Project slug missing.");
      const body = projectInput.parse({
        ...fields,
        id,
        revision,
        status,
        images: images.map(({ id, alt }) => ({ id, alt })),
      });
      await change(
        "projects",
        deleting ? { id, revision, confirm: true } : body,
        deleting ? "DELETE" : "POST",
      );
      location.reload();
    } catch (issue) {
      setError(errorText(issue));
      setBusy(false);
    }
  }
  return (
    <div className="bar">
      <Link href={"/admin/projects/" + project.id}>Edit</Link>
      <Link href={"/admin/projects/" + project.id + "?preview=1"}>Preview</Link>
      {project.status === "published" && (
        <Link href={"/portfolio/" + project.slug}>View</Link>
      )}
      <button disabled={busy} onClick={() => run(false)}>
        {project.status === "published" ? "Unpublish" : "Publish"}
      </button>
      <button disabled={busy} onClick={() => run(true)}>
        Delete
      </button>
      {error && (
        <p role="alert">
          {error} <Link href="/admin/login">Sign in again</Link>
        </p>
      )}
    </div>
  );
}
