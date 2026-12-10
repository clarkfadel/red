"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { Prisma } from "@/generated/prisma/client";
import { requireAdmin } from "@/lib/auth";
import { TAGS } from "@/lib/data";
import { db } from "@/lib/db";
import { checkbox, fieldErrors, text, type FormState } from "@/lib/form";
import { deleteStoredImage, storeImage, UploadError } from "@/lib/media";
import { slugify } from "@/lib/utils";

const optional = (max: number, label: string) =>
  z
    .string()
    .trim()
    .max(max, `${label} must be ${max} characters or fewer.`)
    .transform((v) => (v === "" ? null : v));

const projectSchema = z.object({
  title: z.string().trim().min(2, "Enter a title.").max(160, "Title must be 160 characters or fewer."),
  slug: z
    .string()
    .trim()
    .max(80, "Web address must be 80 characters or fewer.")
    .regex(/^([a-z0-9]+(-[a-z0-9]+)*)?$/, "Use lowercase letters, numbers and single hyphens only."),
  location: z.string().trim().min(2, "Enter a location.").max(120, "Location must be 120 characters or fewer."),
  category: z.enum(["DESIGN_ENGINEERING", "CONTRACTING", "CONSULTANCY"], "Choose a project type."),
  scope: z.string().trim().min(2, "Enter a one-line scope.").max(200, "Scope must be 200 characters or fewer."),
  role: optional(160, "Role"),
  summary: optional(1200, "Summary"),
  challenge: optional(5000, "The challenge"),
  solutions: z
    .array(z.string().max(800, "Each solution line must be 800 characters or fewer."))
    .max(26, "Use 26 solution lines or fewer."),
  featured: z.boolean(),
  published: z.boolean(),
  sortOrder: z.coerce.number().int("Order must be a whole number.").min(0).max(100000),
});

function readProject(formData: FormData) {
  return {
    title: text(formData, "title"),
    slug: text(formData, "slug"),
    location: text(formData, "location"),
    category: text(formData, "category"),
    scope: text(formData, "scope"),
    role: text(formData, "role"),
    summary: text(formData, "summary"),
    challenge: text(formData, "challenge"),
    solutions: text(formData, "solutions")
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean),
    featured: checkbox(formData, "featured"),
    published: checkbox(formData, "published"),
    sortOrder: text(formData, "sortOrder") || "0",
  };
}

function isUniqueViolation(error: unknown) {
  return error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002";
}

export async function saveProject(id: string | null, _prev: FormState, formData: FormData): Promise<FormState> {
  await requireAdmin();
  const parsed = projectSchema.safeParse(readProject(formData));
  if (!parsed.success) return { message: "Please fix the highlighted fields.", errors: fieldErrors(parsed.error) };

  const data = { ...parsed.data, slug: parsed.data.slug || slugify(parsed.data.title) };
  if (!data.slug) return { errors: { slug: "Enter a web address using letters or numbers." } };

  let savedId = id;
  try {
    if (id) {
      const result = await db.project.updateMany({ where: { id }, data });
      if (result.count === 0) return { message: "This project no longer exists." };
    } else {
      const created = await db.project.create({ data, select: { id: true } });
      savedId = created.id;
    }
  } catch (error) {
    if (isUniqueViolation(error)) {
      return { message: "Please fix the highlighted fields.", errors: { slug: "Another project already uses this web address." } };
    }
    throw error;
  }

  updateTag(TAGS.projects);
  if (!id) redirect(`/admin/projects/${savedId}?created=1`);
  return { ok: true, message: "Project saved." };
}

export async function deleteProject(id: string) {
  await requireAdmin();
  const images = await db.projectImage.findMany({ where: { projectId: id }, select: { src: true } });
  await db.project.deleteMany({ where: { id } });
  await Promise.all(images.map((img) => deleteStoredImage(img.src)));
  updateTag(TAGS.projects);
  redirect("/admin/projects?deleted=1");
}

export async function uploadProjectImage(projectId: string, formData: FormData): Promise<FormState> {
  await requireAdmin();
  const project = await db.project.findUnique({ where: { id: projectId }, select: { title: true } });
  if (!project) return { message: "This project no longer exists." };

  const file = formData.get("file");
  if (!(file instanceof File)) return { message: "Choose an image to upload." };

  try {
    const stored = await storeImage(file);
    const last = await db.projectImage.findFirst({
      where: { projectId },
      orderBy: { sortOrder: "desc" },
      select: { sortOrder: true },
    });
    await db.projectImage.create({
      data: {
        projectId,
        ...stored,
        alt: project.title,
        sortOrder: (last?.sortOrder ?? -1) + 1,
      },
    });
  } catch (error) {
    if (error instanceof UploadError) return { message: `${file.name}: ${error.message}` };
    console.error("[upload] failed:", error);
    return { message: `${file.name}: the upload failed. Please try again.` };
  }

  updateTag(TAGS.projects);
  return { ok: true };
}

const imageSchema = z.object({
  alt: z.string().trim().max(300, "Description must be 300 characters or fewer."),
  caption: optional(300, "Caption"),
});

export async function updateProjectImage(imageId: string, _prev: FormState, formData: FormData): Promise<FormState> {
  await requireAdmin();
  const parsed = imageSchema.safeParse({ alt: text(formData, "alt"), caption: text(formData, "caption") });
  if (!parsed.success) return { message: Object.values(fieldErrors(parsed.error))[0] };
  const result = await db.projectImage.updateMany({ where: { id: imageId }, data: parsed.data });
  if (result.count === 0) return { message: "This image no longer exists." };
  updateTag(TAGS.projects);
  return { ok: true, message: "Saved." };
}

/** Moves an image one place up or down. The first image is the project's cover. */
export async function moveProjectImage(imageId: string, direction: "up" | "down" | "first") {
  await requireAdmin();
  const image = await db.projectImage.findUnique({ where: { id: imageId }, select: { projectId: true } });
  if (!image) return;
  const images = await db.projectImage.findMany({
    where: { projectId: image.projectId },
    orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    select: { id: true },
  });
  const order = images.map((i) => i.id);
  const index = order.indexOf(imageId);
  const target = direction === "first" ? 0 : direction === "up" ? index - 1 : index + 1;
  if (index === -1 || target < 0 || target >= order.length || target === index) return;
  order.splice(index, 1);
  order.splice(target, 0, imageId);
  await db.$transaction(order.map((id, i) => db.projectImage.update({ where: { id }, data: { sortOrder: i } })));
  updateTag(TAGS.projects);
}

export async function deleteProjectImage(imageId: string) {
  await requireAdmin();
  const image = await db.projectImage.findUnique({ where: { id: imageId }, select: { src: true } });
  if (!image) return;
  await db.projectImage.delete({ where: { id: imageId } });
  await deleteStoredImage(image.src);
  updateTag(TAGS.projects);
}
