import "server-only";
import sharp from "sharp";
import { db } from "@/lib/db";

export const MAX_UPLOAD_BYTES = 8 * 1024 * 1024;
const ACCEPTED = new Set(["image/jpeg", "image/png", "image/webp", "image/avif", "image/gif", "image/tiff"]);

export type StoredImage = { src: string; width: number; height: number };

/**
 * Checks an uploaded image, turns it the right way up, shrinks it to at most
 * 2400 px wide, converts it to WebP and stores it in the database.
 */
export async function storeImage(file: File): Promise<StoredImage> {
  if (!(file instanceof File) || file.size === 0) throw new UploadError("Choose an image to upload.");
  if (file.size > MAX_UPLOAD_BYTES) throw new UploadError("Images must be 8 MB or smaller.");
  if (file.type && !ACCEPTED.has(file.type)) throw new UploadError("Use a JPG, PNG, WebP, AVIF, GIF or TIFF image.");

  const input = Buffer.from(await file.arrayBuffer());
  let output: { data: Buffer; info: { size: number; width: number; height: number } };
  try {
    output = await sharp(input, { limitInputPixels: 80_000_000 })
      .rotate()
      .resize({ width: 2400, height: 2400, fit: "inside", withoutEnlargement: true })
      .webp({ quality: 82 })
      .toBuffer({ resolveWithObject: true });
  } catch {
    throw new UploadError("That file could not be read as an image.");
  }

  const media = await db.media.create({
    data: {
      filename: file.name.slice(0, 200) || "image",
      mimeType: "image/webp",
      size: output.info.size,
      width: output.info.width,
      height: output.info.height,
      data: new Uint8Array(output.data),
    },
    select: { id: true },
  });

  return { src: `/media/${media.id}.webp`, width: output.info.width, height: output.info.height };
}

/** Removes the stored file behind a /media/… URL. Built-in /images/… files are left alone. */
export async function deleteStoredImage(src: string) {
  const match = /^\/media\/([a-z0-9]+)\.[a-z0-9]+$/i.exec(src);
  if (!match) return;
  await db.media.deleteMany({ where: { id: match[1] } });
}

export class UploadError extends Error {}
