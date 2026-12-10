"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Close, Expand } from "@/components/icons";
import { cn } from "@/lib/utils";

export type GalleryImage = {
  src: string;
  alt: string;
  caption?: string | null;
  width: number;
  height: number;
};

/**
 * Thumbnail grid that opens a full-screen viewer. Uses the native <dialog>
 * element, so focus, Escape and the backdrop are handled by the browser.
 */
export function Gallery({
  images,
  columns = "sm:grid-cols-2 lg:grid-cols-3",
  fit = "cover",
}: {
  images: GalleryImage[];
  columns?: string;
  fit?: "cover" | "contain";
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);

  const open = (i: number) => {
    setIndex(i);
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();
  const step = useCallback(
    (delta: number) => setIndex((i) => (i === null ? i : (i + delta + images.length) % images.length)),
    [images.length],
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };
    const onClose = () => setIndex(null);
    dialog.addEventListener("keydown", onKey);
    dialog.addEventListener("close", onClose);
    return () => {
      dialog.removeEventListener("keydown", onKey);
      dialog.removeEventListener("close", onClose);
    };
  }, [step]);

  const current = index === null ? null : images[index];

  return (
    <>
      <ul className={cn("grid gap-6", columns)}>
        {images.map((image, i) => (
          <li key={`${image.src}-${i}`}>
            <figure>
              <button
                type="button"
                onClick={() => open(i)}
                className="group relative block aspect-[4/3] w-full overflow-hidden border border-line bg-white"
                aria-label={`View larger: ${image.caption || image.alt}`}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className={cn(
                    "transition-transform duration-500 group-hover:scale-[1.03]",
                    fit === "cover" ? "object-cover" : "object-contain p-3",
                  )}
                />
                <span className="absolute right-3 bottom-3 inline-flex size-9 items-center justify-center bg-white/90 text-ink opacity-0 shadow-sm transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Expand size={16} />
                </span>
              </button>
              {image.caption && <figcaption className="mt-3 text-sm leading-snug text-muted">{image.caption}</figcaption>}
            </figure>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-label="Image viewer"
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-night/95 p-0 text-white backdrop:bg-black/70"
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
      >
        {current && (
          <div className="flex h-full flex-col" onClick={(event) => event.target === event.currentTarget && close()}>
            <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
              <p className="text-sm text-white/60 tabular-nums">
                {index! + 1} / {images.length}
              </p>
              <button
                type="button"
                onClick={close}
                className="inline-flex size-11 items-center justify-center text-white hover:text-red"
                autoFocus
              >
                <Close size={26} />
                <span className="sr-only">Close viewer</span>
              </button>
            </div>
            <div className="relative min-h-0 flex-1 px-4 sm:px-20">
              <div className="relative h-full w-full">
                <Image
                  key={current.src}
                  src={current.src}
                  alt={current.alt}
                  fill
                  sizes="100vw"
                  className="animate-fade-up object-contain"
                />
              </div>
              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    className="absolute top-1/2 left-2 inline-flex size-12 -translate-y-1/2 items-center justify-center bg-white/10 text-white hover:bg-red sm:left-5"
                  >
                    <ArrowLeft size={22} />
                    <span className="sr-only">Previous image</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    className="absolute top-1/2 right-2 inline-flex size-12 -translate-y-1/2 items-center justify-center bg-white/10 text-white hover:bg-red sm:right-5"
                  >
                    <ArrowRight size={22} />
                    <span className="sr-only">Next image</span>
                  </button>
                </>
              )}
            </div>
            <p className="min-h-14 px-6 py-4 text-center text-sm text-white/80">{current.caption || current.alt}</p>
          </div>
        )}
      </dialog>
    </>
  );
}
