"use client";

import { useActionState, useState, type ChangeEvent } from "react";
import CaseStudyBody from "@/components/CaseStudyBody";
import type { Project, ProjectImage } from "@/types/project";
import { uploadProjectImage } from "./actions";

type FormState = { error?: string };

// Shared by /admin/projects/new and /admin/projects/[id]/edit — same
// form either way, just a different `action` and starting values.
// 11-admin-page.md: "a form for every field... a plain <textarea> for
// the Markdown body, with a live preview next to it." The live preview
// reuses CaseStudyBody directly (not a re-implementation of its
// Markdown rendering), so what you see here is exactly what the real
// case study page will show.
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

  return (
    <form action={formAction} className="flex flex-col gap-5">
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

      <Field label="Slug" name="slug" defaultValue={project?.slug} required />
      <Field
        label="Title"
        name="title"
        defaultValue={project?.title}
        required
      />
      <Field
        label="Summary"
        name="summary"
        defaultValue={project?.summary}
        textarea
        required
      />
      <Field label="Role" name="role" defaultValue={project?.role} required />
      <Field
        label="Stack (comma-separated)"
        name="stack"
        defaultValue={project?.stack.join(", ")}
        required
      />
      <Field
        label="Stack details (optional, case study box only)"
        name="stackDetails"
        defaultValue={project?.stackDetails}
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
        label="Start date (YYYY-MM)"
        name="startDate"
        defaultValue={project?.startDate}
        required
      />
      <Field
        label="Live URL (optional)"
        name="liveUrl"
        defaultValue={project?.liveUrl}
      />
      <Field
        label="Repo URL (optional)"
        name="repoUrl"
        defaultValue={project?.repoUrl}
      />
      <Field
        label="Demo video URL (optional)"
        name="demoVideoUrl"
        defaultValue={project?.demoVideoUrl}
      />
      <Field
        label="Order"
        name="order"
        type="number"
        defaultValue={project?.order?.toString() ?? "1"}
        required
      />

      <div className="flex gap-6">
        <label className="flex items-center gap-2 text-sm font-medium">
          <input
            type="checkbox"
            name="featured"
            defaultChecked={project?.featured ?? true}
          />
          Featured
        </label>
        <label className="flex items-center gap-2 text-sm font-medium">
          <input
            type="checkbox"
            name="published"
            defaultChecked={project?.published ?? false}
          />
          Published
        </label>
      </div>

      <div className="flex flex-col gap-1.5">
        <span className="text-sm font-medium">Cover image</span>
        <input type="hidden" name="coverImage" value={coverImage} />
        {coverImage && (
          // eslint-disable-next-line @next/next/no-img-element -- admin-only preview of an arbitrary uploaded URL, not a public page (CLAUDE.md's next/image rule is about the public site's performance budget).
          <img
            src={coverImage}
            alt=""
            className="border-border h-32 w-full rounded-[10px] border object-cover"
          />
        )}
        <input type="file" accept="image/*" onChange={handleCoverUpload} />
      </div>

      <div className="flex flex-col gap-3">
        <span className="text-sm font-medium">Screenshots</span>
        <input type="hidden" name="images" value={JSON.stringify(images)} />
        {images.map((img, i) => (
          <div
            key={i}
            className="border-border flex flex-col gap-2 rounded-[10px] border p-3"
          >
            {img.src && (
              // eslint-disable-next-line @next/next/no-img-element -- see cover image note above.
              <img
                src={img.src}
                alt=""
                className="border-border h-24 w-full rounded-[10px] border object-cover"
              />
            )}
            <input
              type="file"
              accept="image/*"
              onChange={(e) => handleScreenshotUpload(i, e)}
            />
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
              className="border-border bg-surface min-h-11 rounded-[10px] border px-3 text-sm"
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
              className="border-border bg-surface min-h-11 rounded-[10px] border px-3 text-sm"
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
        <button
          type="button"
          onClick={() =>
            setImages((prev) => [...prev, { src: "", alt: "", caption: "" }])
          }
          className="border-border min-h-11 self-start rounded-[10px] border px-3 text-sm font-medium"
        >
          + Add screenshot
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="body" className="text-sm font-medium">
            Body (Markdown)
          </label>
          <textarea
            id="body"
            name="body"
            required
            value={body}
            onChange={(e) => setBody(e.target.value)}
            rows={20}
            className="border-border bg-surface rounded-[10px] border p-3 font-mono text-sm"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <span className="text-sm font-medium">Preview</span>
          <div className="border-border flex flex-col gap-4 rounded-[10px] border p-3">
            <CaseStudyBody body={body} />
          </div>
        </div>
      </div>

      <button
        type="submit"
        disabled={pending}
        className="bg-accent text-on-accent min-h-11 self-start rounded-[10px] px-6 font-semibold disabled:opacity-60"
      >
        {pending ? "Saving…" : "Save"}
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  defaultValue,
  required,
  textarea,
  type = "text",
}: {
  label: string;
  name: string;
  defaultValue?: string;
  required?: boolean;
  textarea?: boolean;
  type?: string;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={name} className="text-sm font-medium">
        {label}
      </label>
      {textarea ? (
        <textarea
          id={name}
          name={name}
          defaultValue={defaultValue}
          required={required}
          rows={3}
          className="border-border bg-surface rounded-[10px] border p-3 text-sm"
        />
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          defaultValue={defaultValue}
          required={required}
          className="border-border bg-surface min-h-11 rounded-[10px] border px-3 text-sm"
        />
      )}
    </div>
  );
}
