"use client";

import { useActionState, useState, type ChangeEvent } from "react";
import CaseStudyBody from "@/components/CaseStudyBody";
import type { Project, ProjectImage } from "@/types/project";
import { uploadProjectImage } from "./actions";
import DeleteProjectButton from "./DeleteProjectButton";

type FormState = { error?: string };

// Shared by /admin/projects/new and /admin/projects/[id]/edit — same
// form either way, just a different `action` and starting values.
// Laid out per the mockup (AdminEditor.dc.html): a main column of
// Basics/Tech stack/Links/Case study cards, and a sidebar of
// Visibility/Cover image/Screenshots/Delete cards. Field `name`s are
// unchanged from the plain version, so formDataToProjectInput
// (src/lib/validation/project.ts) didn't need to change.
export default function ProjectForm({
  project,
  action,
}: {
  project?: Project;
  action: (prevState: FormState, formData: FormData) => Promise<FormState>;
}) {
  const [state, formAction, pending] = useActionState(action, {});
  const [body, setBody] = useState(project?.body ?? "");
  const [coverImage, setCoverImage] = useState(project?.coverImage ?? "");
  const [images, setImages] = useState<ProjectImage[]>(project?.images ?? []);
  const [uploadError, setUploadError] = useState<string>();
  const [stack, setStack] = useState<string[]>(project?.stack ?? []);
  const [newTech, setNewTech] = useState("");
  const [published, setPublished] = useState(project?.published ?? false);
  const [tab, setTab] = useState<"write" | "preview">("write");

  async function uploadFile(file: File) {
    setUploadError(undefined);
    const fd = new FormData();
    fd.set("file", file);
    const result = await uploadProjectImage(fd);
    if ("error" in result) {
      setUploadError(result.error);
      return null;
    }
    return result.url;
  }

  async function handleCoverUpload(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = ""; // lets picking the same file again re-fire onChange
    if (!file) return;
    const url = await uploadFile(file);
    if (url) setCoverImage(url);
  }

  async function handleScreenshotUpload(
    index: number,
    e: ChangeEvent<HTMLInputElement>,
  ) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    const url = await uploadFile(file);
    if (url) {
      setImages((prev) =>
        prev.map((img, i) => (i === index ? { ...img, src: url } : img)),
      );
    }
  }

  function addTech() {
    const v = newTech.trim();
    if (v && !stack.includes(v)) setStack((prev) => [...prev, v]);
    setNewTech("");
  }

  return (
    <form action={formAction} className="flex flex-col gap-4">
      {state.error && (
        <p
          role="alert"
          className="border-danger-border bg-danger-bg text-danger rounded-[10px] border px-3 py-2 text-sm"
        >
          {state.error}
        </p>
      )}
      {uploadError && (
        <p
          role="alert"
          className="border-danger-border bg-danger-bg text-danger rounded-[10px] border px-3 py-2 text-sm"
        >
          Upload failed: {uploadError}
        </p>
      )}

      <div className="flex flex-wrap items-start gap-[18px] lg:gap-6">
        {/* Main column. */}
        <div className="flex min-w-0 grow-[999] basis-[620px] flex-col gap-4">
          <Card title="Basics">
            <Field
              label="Title"
              name="title"
              defaultValue={project?.title}
              required
            />
            <div className="flex flex-col gap-1.5">
              <label htmlFor="slug" className="text-sm font-semibold">
                Page address
              </label>
              <div className="border-border flex h-[46px] overflow-hidden rounded-[10px] border">
                <span className="bg-surface text-muted border-border flex items-center border-r px-2.5 text-sm">
                  /projects/
                </span>
                <input
                  id="slug"
                  name="slug"
                  type="text"
                  defaultValue={project?.slug}
                  required
                  className="bg-bg text-text min-w-0 flex-1 px-3 text-base"
                />
              </div>
            </div>
            <Field
              label="Card summary"
              name="summary"
              defaultValue={project?.summary}
              textarea
              required
              hint="Shown on the project card. Keep it to two or three lines."
            />
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <Field
                label="Role"
                name="role"
                defaultValue={project?.role}
                required
              />
              <Field
                label="Status"
                name="status"
                defaultValue={project?.status}
                required
              />
              <Field
                label="Status note (optional)"
                name="statusNote"
                defaultValue={project?.statusNote}
              />
              <Field
                label="Started (YYYY-MM)"
                name="startDate"
                defaultValue={project?.startDate}
                required
              />
            </div>
          </Card>

          <Card title="Tech stack">
            <div className="flex flex-wrap gap-2">
              {stack.map((name) => (
                <span
                  key={name}
                  className="bg-chip text-chip-text flex items-center gap-0.5 rounded-lg py-0.5 pr-0.5 pl-3 text-sm font-medium"
                >
                  {name}
                  <button
                    type="button"
                    onClick={() =>
                      setStack((prev) => prev.filter((x) => x !== name))
                    }
                    aria-label={`Remove ${name}`}
                    className="flex size-8 items-center justify-center text-lg leading-none"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
            <input type="hidden" name="stack" value={stack.join(", ")} />
            <div className="flex gap-2">
              <label htmlFor="newTech" className="sr-only">
                Add a technology
              </label>
              <input
                id="newTech"
                type="text"
                placeholder="Add a technology"
                value={newTech}
                onChange={(e) => setNewTech(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addTech();
                  }
                }}
                className="border-border bg-bg text-text min-w-0 flex-1 rounded-[10px] border px-3 text-base"
                style={{ height: 44 }}
              />
              <button
                type="button"
                onClick={addTech}
                className="border-accent text-accent rounded-[10px] border-[1.5px] px-4 font-semibold"
              >
                Add
              </button>
            </div>
            <Field
              label="Stack details (optional, case study box only)"
              name="stackDetails"
              defaultValue={project?.stackDetails}
            />
          </Card>

          <Card title="Links">
            <Field
              label="Demo video"
              name="demoVideoUrl"
              type="url"
              placeholder="https://youtu.be/…"
              defaultValue={project?.demoVideoUrl}
            />
            <Field
              label="Live site"
              name="liveUrl"
              type="url"
              placeholder="https://"
              defaultValue={project?.liveUrl}
            />
            <Field
              label="GitHub repository"
              name="repoUrl"
              type="url"
              placeholder="Leave empty for a private repository"
              defaultValue={project?.repoUrl}
            />
          </Card>

          <Card title="Case study" headerRight="Markdown">
            <div
              role="tablist"
              className="bg-surface grid grid-cols-2 gap-1 rounded-[10px] p-1 md:hidden"
            >
              <button
                type="button"
                role="tab"
                aria-selected={tab === "write"}
                onClick={() => setTab("write")}
                className={`rounded-lg p-2.5 font-semibold ${tab === "write" ? "bg-bg" : ""}`}
              >
                Write
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tab === "preview"}
                onClick={() => setTab("preview")}
                className={`rounded-lg p-2.5 font-semibold ${tab === "preview" ? "bg-bg" : ""}`}
              >
                Preview
              </button>
            </div>
            <div className="grid gap-3.5 md:grid-cols-2">
              <div className={tab === "write" ? "block" : "hidden md:block"}>
                <label htmlFor="body" className="sr-only">
                  Case study in Markdown
                </label>
                <textarea
                  id="body"
                  name="body"
                  required
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  rows={18}
                  className="border-border bg-surface text-text w-full rounded-[10px] border p-3 font-mono text-sm leading-relaxed"
                />
              </div>
              <div
                className={`border-border rounded-[10px] border p-3.5 ${
                  tab === "preview" ? "block" : "hidden md:block"
                }`}
              >
                <CaseStudyBody body={body} />
              </div>
            </div>
          </Card>
        </div>

        {/* Sidebar. */}
        <div className="flex min-w-0 grow basis-[320px] flex-col gap-4">
          <Card title="Visibility">
            <button
              type="button"
              role="switch"
              aria-checked={published}
              onClick={() => setPublished((p) => !p)}
              className="text-text flex items-center justify-between gap-3 text-left"
            >
              <span>
                <span className="block font-semibold">Published</span>
                <span className="text-muted mt-0.5 block text-[13px]">
                  {published
                    ? "Visible on your portfolio"
                    : "Hidden from your portfolio"}
                </span>
              </span>
              <span
                className={`flex size-[28px] w-12 flex-none items-center rounded-full p-[3px] ${
                  published
                    ? "bg-accent justify-end"
                    : "bg-switch-off justify-start"
                }`}
              >
                <span className="size-[22px] rounded-full bg-white" />
              </span>
            </button>
            {published && <input type="hidden" name="published" value="on" />}

            <label className="flex items-center gap-2.5 font-medium">
              <input
                type="checkbox"
                name="featured"
                defaultChecked={project?.featured ?? true}
                className="accent-accent size-5"
              />
              Show on the home page
            </label>
            <div className="flex items-center gap-2.5">
              <label htmlFor="order" className="font-medium">
                Order
              </label>
              <input
                id="order"
                name="order"
                type="number"
                min={1}
                defaultValue={project?.order?.toString() ?? "1"}
                required
                className="border-border bg-bg text-text h-10 w-[72px] rounded-[10px] border px-2.5 text-base"
              />
            </div>

            <div className="mt-1 hidden flex-col gap-2 lg:flex">
              <SaveButton pending={pending} />
              <a
                href="/admin"
                className="border-border min-h-11 content-center rounded-[10px] border p-3 text-center font-semibold"
              >
                Cancel
              </a>
            </div>
          </Card>

          <Card title="Cover image">
            <div className="bg-shot text-muted flex aspect-video items-center justify-center rounded-[10px] p-3 text-center text-[13px]">
              {coverImage ? (
                // eslint-disable-next-line @next/next/no-img-element -- admin-only preview of an arbitrary uploaded URL, not a public page (CLAUDE.md's next/image rule is about the public site's performance budget).
                <img
                  src={coverImage}
                  alt=""
                  className="size-full rounded-[10px] object-cover"
                />
              ) : (
                "No cover image yet"
              )}
            </div>
            <input type="hidden" name="coverImage" value={coverImage} />
            <label className="border-border bg-surface text-text flex min-h-11 cursor-pointer items-center justify-center rounded-[10px] border px-3 text-center font-semibold">
              {coverImage ? "Replace image" : "Add cover image"}
              <input
                type="file"
                accept="image/*"
                onChange={handleCoverUpload}
                className="hidden"
              />
            </label>
          </Card>

          <Card title="Screenshots">
            {images.map((img, i) => (
              <div
                key={i}
                className="border-border flex flex-col gap-2 rounded-[10px] border p-3"
              >
                <div className="flex items-center gap-3">
                  <div className="bg-shot size-[54px] w-[72px] flex-none rounded-lg">
                    {img.src && (
                      // eslint-disable-next-line @next/next/no-img-element -- see cover image note above.
                      <img
                        src={img.src}
                        alt=""
                        className="size-full rounded-lg object-cover"
                      />
                    )}
                  </div>
                  <label className="border-border bg-bg text-text flex min-h-11 flex-1 cursor-pointer items-center justify-center rounded-[10px] border px-2 text-center text-sm font-medium">
                    {img.src ? "Replace" : "Upload"}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleScreenshotUpload(i, e)}
                      className="hidden"
                    />
                  </label>
                </div>
                <input
                  placeholder="Alt text"
                  value={img.alt}
                  onChange={(e) =>
                    setImages((prev) =>
                      prev.map((p, idx) =>
                        idx === i ? { ...p, alt: e.target.value } : p,
                      ),
                    )
                  }
                  className="border-border bg-surface text-text min-h-11 rounded-[10px] border px-3 text-sm"
                />
                <input
                  placeholder="Caption"
                  value={img.caption}
                  onChange={(e) =>
                    setImages((prev) =>
                      prev.map((p, idx) =>
                        idx === i ? { ...p, caption: e.target.value } : p,
                      ),
                    )
                  }
                  className="border-border bg-surface text-text min-h-11 rounded-[10px] border px-3 text-sm"
                />
                <button
                  type="button"
                  onClick={() =>
                    setImages((prev) => prev.filter((_, idx) => idx !== i))
                  }
                  className="text-danger self-start text-sm font-semibold"
                >
                  Remove
                </button>
              </div>
            ))}
            <input type="hidden" name="images" value={JSON.stringify(images)} />
            <button
              type="button"
              onClick={() =>
                setImages((prev) => [
                  ...prev,
                  { src: "", alt: "", caption: "" },
                ])
              }
              className="border-accent text-accent bg-surface rounded-[10px] border-[1.5px] border-dashed p-3 text-center font-semibold"
            >
              + Add screenshots
              <span className="text-muted mt-1 block text-[13px] font-normal">
                PNG or WebP, dummy data only
              </span>
            </button>
          </Card>

          {project && (
            <Card title="Delete project" danger>
              <p className="text-muted text-sm leading-relaxed">
                Removes the project and its images from the site. This
                can&apos;t be undone.
              </p>
              <DeleteProjectButton
                id={project.id}
                slug={project.slug}
                title={project.title}
                variant="outline"
              />
            </Card>
          )}
        </div>
      </div>

      {/* Phone: a sticky bottom bar instead of the sidebar's inline buttons. */}
      <div className="bg-bg border-border sticky bottom-0 -mx-5 grid grid-cols-[1fr_2fr] gap-2.5 border-t px-5 py-3 lg:hidden">
        <a
          href="/admin"
          className="border-border min-h-11 content-center rounded-[10px] border text-center font-semibold"
        >
          Cancel
        </a>
        <SaveButton pending={pending} />
      </div>
    </form>
  );
}

function SaveButton({ pending }: { pending: boolean }) {
  return (
    <button
      type="submit"
      disabled={pending}
      className="bg-accent text-on-accent min-h-11 rounded-[10px] p-3 text-center font-semibold disabled:opacity-60"
    >
      {pending ? "Saving…" : "Save changes"}
    </button>
  );
}

function Card({
  title,
  headerRight,
  danger,
  children,
}: {
  title: string;
  headerRight?: string;
  danger?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section
      className={`bg-bg flex flex-col gap-3.5 rounded-2xl border p-[18px] ${
        danger ? "border-danger-border" : "border-border"
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-[17px] font-semibold">{title}</h2>
        {headerRight && (
          <span className="text-muted text-[13px]">{headerRight}</span>
        )}
      </div>
      {children}
    </section>
  );
}

function Field({
  label,
  name,
  defaultValue,
  required,
  textarea,
  type = "text",
  placeholder,
  hint,
}: {
  label: string;
  name: string;
  defaultValue?: string;
  required?: boolean;
  textarea?: boolean;
  type?: string;
  placeholder?: string;
  hint?: string;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={name} className="text-sm font-semibold">
        {label}
      </label>
      {textarea ? (
        <textarea
          id={name}
          name={name}
          defaultValue={defaultValue}
          required={required}
          placeholder={placeholder}
          rows={4}
          className="border-border bg-bg text-text rounded-[10px] border p-3 text-base leading-relaxed"
        />
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          defaultValue={defaultValue}
          required={required}
          placeholder={placeholder}
          className="border-border bg-bg text-text h-[46px] rounded-[10px] border px-3 text-base"
        />
      )}
      {hint && <p className="text-muted text-[13px]">{hint}</p>}
    </div>
  );
}
