"use client";

import Image from "next/image";
import { useRef, useState, useTransition, type DragEvent } from "react";
import {
  deleteProjectImage,
  moveProjectImage,
  updateProjectImage,
  uploadProjectImage,
} from "@/app/admin/actions/projects";
import { FormAlert, SubmitButton } from "@/components/admin/buttons";
import { useFormAction } from "@/components/admin/useFormAction";
import { ChevronDown, ChevronUp, Trash, Upload } from "@/components/icons";
import { cn } from "@/lib/utils";

type Img = { id: string; src: string; alt: string; caption: string };

const MAX_BYTES = 8 * 1024 * 1024;

export function ImageManager({ projectId, images }: { projectId: string; images: Img[] }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [progress, setProgress] = useState<{ done: number; total: number } | null>(null);
  const [errors, setErrors] = useState<string[]>([]);

  async function upload(fileList: FileList | File[]) {
    const files = Array.from(fileList).filter((f) => f.size > 0);
    if (files.length === 0) return;
    const problems: string[] = [];
    setErrors([]);
    setProgress({ done: 0, total: files.length });
    // One file per request keeps each upload well under the server's size limit.
    for (const [i, file] of files.entries()) {
      if (!file.type.startsWith("image/")) {
        problems.push(`${file.name}: not an image.`);
      } else if (file.size > MAX_BYTES) {
        problems.push(`${file.name}: larger than 8 MB.`);
      } else {
        const formData = new FormData();
        formData.append("file", file);
        try {
          const result = await uploadProjectImage(projectId, formData);
          if (!result.ok && result.message) problems.push(result.message);
        } catch {
          problems.push(`${file.name}: the upload failed. Check your connection and try again.`);
        }
      }
      setProgress({ done: i + 1, total: files.length });
    }
    setErrors(problems);
    setProgress(null);
    if (inputRef.current) inputRef.current.value = "";
  }

  const onDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragging(false);
    if (progress) return;
    void upload(event.dataTransfer.files);
  };

  return (
    <div className="space-y-5">
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
        className={cn(
          "flex flex-col items-center justify-center gap-3 border-2 border-dashed px-4 py-7 text-center transition-colors",
          dragging ? "border-red bg-red-soft" : "border-line bg-paper-2",
        )}
      >
        <Upload size={24} className="text-subtle" />
        {progress ? (
          <p className="text-sm font-medium" role="status">
            Uploading {Math.min(progress.done + 1, progress.total)} of {progress.total}…
          </p>
        ) : (
          <>
            <p className="text-sm text-muted">Drag photos or drawings here, or</p>
            <label className="btn-dark min-h-10 cursor-pointer">
              Choose files
              <input
                ref={inputRef}
                type="file"
                accept="image/*"
                multiple
                className="sr-only"
                onChange={(e) => e.target.files && void upload(e.target.files)}
              />
            </label>
            <p className="text-xs text-subtle">JPG, PNG or WebP, up to 8 MB each. Images are resized automatically.</p>
          </>
        )}
      </div>

      {errors.length > 0 && (
        <div role="alert" className="space-y-1 border-l-2 border-red bg-red-soft px-4 py-3 text-sm text-red-dark">
          {errors.map((e) => (
            <p key={e}>{e}</p>
          ))}
        </div>
      )}

      {images.length === 0 ? (
        <p className="text-sm text-muted">No images yet. The first image becomes the cover photo.</p>
      ) : (
        <ol className="space-y-4">
          {images.map((image, i) => (
            <ImageRow key={image.id} image={image} index={i} count={images.length} />
          ))}
        </ol>
      )}
    </div>
  );
}

function ImageRow({ image, index, count }: { image: Img; index: number; count: number }) {
  const { state, pending, onSubmit } = useFormAction(updateProjectImage.bind(null, image.id));
  const [busy, startTransition] = useTransition();

  const run = (fn: () => Promise<void>) => startTransition(fn);

  return (
    <li className={cn("border border-line p-3", busy && "opacity-60")}>
      <div className="flex gap-3">
        <div className="relative size-20 shrink-0 overflow-hidden border border-line bg-paper-2">
          <Image src={image.src} alt="" fill sizes="80px" className="object-cover" />
        </div>
        <div className="flex min-w-0 flex-1 flex-col justify-between gap-2">
          <div className="flex items-center gap-2">
            {index === 0 ? (
              <span className="bg-red px-2 py-0.5 text-xs font-semibold text-white">Cover</span>
            ) : (
              <button
                type="button"
                disabled={busy}
                onClick={() => run(() => moveProjectImage(image.id, "first"))}
                className="text-xs font-semibold text-muted underline-offset-2 hover:text-red hover:underline"
              >
                Make cover
              </button>
            )}
          </div>
          <div className="flex gap-1">
            <button
              type="button"
              disabled={busy || index === 0}
              onClick={() => run(() => moveProjectImage(image.id, "up"))}
              className="inline-flex size-8 items-center justify-center border border-line hover:border-ink disabled:opacity-30"
            >
              <ChevronUp size={16} />
              <span className="sr-only">Move up</span>
            </button>
            <button
              type="button"
              disabled={busy || index === count - 1}
              onClick={() => run(() => moveProjectImage(image.id, "down"))}
              className="inline-flex size-8 items-center justify-center border border-line hover:border-ink disabled:opacity-30"
            >
              <ChevronDown size={16} />
              <span className="sr-only">Move down</span>
            </button>
            <button
              type="button"
              disabled={busy}
              onClick={() => {
                if (window.confirm("Delete this image?")) run(() => deleteProjectImage(image.id));
              }}
              className="ml-auto inline-flex size-8 items-center justify-center border border-line text-red hover:border-red hover:bg-red hover:text-white"
            >
              <Trash size={16} />
              <span className="sr-only">Delete image</span>
            </button>
          </div>
        </div>
      </div>

      <form onSubmit={onSubmit} className="mt-3 space-y-2">
        <FormAlert ok={state.ok} message={state.message} />
        <label className="block">
          <span className="sr-only">Caption</span>
          <input name="caption" defaultValue={image.caption} placeholder="Caption, e.g. Typical mullion detail" className="field py-2 text-sm" />
        </label>
        <label className="block">
          <span className="sr-only">Description for screen readers</span>
          <input name="alt" defaultValue={image.alt} placeholder="Short description of the image" className="field py-2 text-sm" />
        </label>
        <SubmitButton pending={pending} className="btn-outline min-h-0 px-3 py-1.5 text-xs" pendingText="Saving…">
          Save caption
        </SubmitButton>
      </form>
    </li>
  );
}
