"use server";

import bcrypt from "bcryptjs";
import { refresh } from "next/cache";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import { fieldErrors, text, type FormState } from "@/lib/form";
import { writeSession } from "@/lib/session";

const password = z
  .string()
  .min(10, "Use at least 10 characters.")
  .max(200, "Use 200 characters or fewer.");

export async function changePassword(_prev: FormState, formData: FormData): Promise<FormState> {
  const admin = await requireAdmin();
  const current = text(formData, "current");
  const parsed = password.safeParse(text(formData, "next"));
  if (!parsed.success) return { errors: { next: parsed.error.issues[0]!.message } };
  if (text(formData, "confirm") !== parsed.data) return { errors: { confirm: "The two new passwords do not match." } };

  const user = await db.adminUser.findUnique({ where: { id: admin.id } });
  if (!user || !(await bcrypt.compare(current, user.passwordHash))) {
    return { errors: { current: "Your current password is not correct." } };
  }

  const updated = await db.adminUser.update({
    where: { id: user.id },
    data: { passwordHash: await bcrypt.hash(parsed.data, 12), sessionVersion: { increment: 1 } },
  });
  // Signs out every other device; this one gets a fresh session.
  await writeSession({ uid: updated.id, v: updated.sessionVersion });
  return { ok: true, message: "Password changed. Other devices have been signed out." };
}

const newAdmin = z.object({
  name: z.string().trim().min(2, "Enter a name.").max(120, "Name is too long."),
  email: z.string().trim().toLowerCase().max(200, "Email is too long.").pipe(z.email("Enter a valid email address.")),
  password,
});

export async function createAdmin(_prev: FormState, formData: FormData): Promise<FormState> {
  await requireAdmin();
  const parsed = newAdmin.safeParse({
    name: text(formData, "name"),
    email: text(formData, "email"),
    password: text(formData, "password"),
  });
  if (!parsed.success) return { message: "Please fix the highlighted fields.", errors: fieldErrors(parsed.error) };
  if (await db.adminUser.findUnique({ where: { email: parsed.data.email } })) {
    return { errors: { email: "An admin with this email already exists." } };
  }
  await db.adminUser.create({
    data: {
      name: parsed.data.name,
      email: parsed.data.email,
      passwordHash: await bcrypt.hash(parsed.data.password, 12),
    },
  });
  refresh();
  return { ok: true, message: `${parsed.data.name} can now sign in.` };
}

export async function deleteAdmin(id: string) {
  const admin = await requireAdmin();
  if (id === admin.id) return;
  if ((await db.adminUser.count()) <= 1) return;
  await db.adminUser.deleteMany({ where: { id } });
  refresh();
}
