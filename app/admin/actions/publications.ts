"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth";
import { TAGS } from "@/lib/data";
import { db } from "@/lib/db";
import { checkbox, fieldErrors, text, type FormState } from "@/lib/form";

const schema = z.object({
  title: z.string().trim().min(2, "Enter a title.").max(240, "Title must be 240 characters or fewer."),
  year: z.coerce
    .number("Enter a year.")
    .int("Enter a year.")
    .min(1990, "Enter a year from 1990 onwards.")
    .max(2100, "Enter a valid year."),
  outlet: z.string().trim().min(2, "Enter where it was published.").max(120, "Must be 120 characters or fewer."),
  url: z
    .string()
    .trim()
    .max(600, "Link must be 600 characters or fewer.")
    .pipe(z.url({ protocol: /^https?$/, error: "Enter a full link starting with https://" })),
  published: z.boolean(),
});

function read(formData: FormData) {
  return {
    title: text(formData, "title"),
    year: text(formData, "year"),
    outlet: text(formData, "outlet"),
    url: text(formData, "url"),
    published: checkbox(formData, "published"),
  };
}

export async function savePublication(id: string | null, _prev: FormState, formData: FormData): Promise<FormState> {
  await requireAdmin();
  const parsed = schema.safeParse(read(formData));
  if (!parsed.success) return { message: "Please fix the highlighted fields.", errors: fieldErrors(parsed.error) };

  if (id) {
    const result = await db.publication.updateMany({ where: { id }, data: parsed.data });
    if (result.count === 0) return { message: "This publication no longer exists." };
    updateTag(TAGS.publications);
    return { ok: true, message: "Publication saved." };
  }

  await db.publication.create({ data: parsed.data });
  updateTag(TAGS.publications);
  redirect("/admin/publications?created=1");
}

export async function deletePublication(id: string) {
  await requireAdmin();
  await db.publication.deleteMany({ where: { id } });
  updateTag(TAGS.publications);
  redirect("/admin/publications?deleted=1");
}
