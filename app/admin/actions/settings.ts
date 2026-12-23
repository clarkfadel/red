"use server";

import { updateTag } from "next/cache";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth";
import { TAGS } from "@/lib/data";
import { db } from "@/lib/db";
import { fieldErrors, text, type FormState } from "@/lib/form";

const emailOrEmpty = (label: string) =>
  z
    .string()
    .trim()
    .toLowerCase()
    .max(200, `${label} is too long.`)
    .refine((v) => v === "" || z.email().safeParse(v).success, `Enter a valid ${label.toLowerCase()}.`);

const schema = z.object({
  email: emailOrEmpty("Email address"),
  projectsEmail: emailOrEmpty("Projects email"),
  phone: z
    .string()
    .trim()
    .max(40, "Phone number is too long.")
    .refine((v) => v === "" || /^[+()\d\s.-]{6,}$/.test(v), "Enter a valid phone number."),
  location: z.string().trim().max(160, "Location must be 160 characters or fewer."),
  linkedinUrl: z
    .string()
    .trim()
    .max(300, "Link is too long.")
    .refine((v) => v === "" || /^https:\/\/([a-z0-9-]+\.)*linkedin\.com\//i.test(v), "Enter a full LinkedIn link starting with https://"),
  notifyEmail: emailOrEmpty("Alert email"),
});

export async function saveSettings(_prev: FormState, formData: FormData): Promise<FormState> {
  await requireAdmin();
  const parsed = schema.safeParse({
    email: text(formData, "email"),
    projectsEmail: text(formData, "projectsEmail"),
    phone: text(formData, "phone"),
    location: text(formData, "location"),
    linkedinUrl: text(formData, "linkedinUrl"),
    notifyEmail: text(formData, "notifyEmail"),
  });
  if (!parsed.success) return { message: "Please fix the highlighted fields.", errors: fieldErrors(parsed.error) };

  await db.siteSettings.upsert({ where: { id: 1 }, update: parsed.data, create: { id: 1, ...parsed.data } });
  updateTag(TAGS.settings);
  return { ok: true, message: "Settings saved. The website shows the new details now." };
}
