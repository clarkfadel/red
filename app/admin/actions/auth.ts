"use server";

import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import type { FormState } from "@/lib/form";
import { clientIp, hit, reset } from "@/lib/rate-limit";
import { clearSession, writeSession } from "@/lib/session";

// Compared against when the email is unknown, so both paths take about the same time.
let dummyHash: string | undefined;
async function getDummyHash() {
  dummyHash ??= await bcrypt.hash("no-such-admin-account", 12);
  return dummyHash;
}

export async function login(_prev: FormState, formData: FormData): Promise<FormState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");
  if (!email || !password) return { message: "Enter your email and password." };

  const ip = await clientIp();
  const keys = [`login:ip:${ip}`, `login:email:${email}`];
  if (!keys.every((k) => hit(k, 8, 15 * 60 * 1000))) {
    return { message: "Too many attempts. Please wait 15 minutes and try again." };
  }

  const user = await db.adminUser.findUnique({ where: { email } });
  const valid = await bcrypt.compare(password, user?.passwordHash ?? (await getDummyHash()));
  if (!user || !valid) return { message: "That email and password do not match." };

  keys.forEach(reset);
  await db.adminUser.update({ where: { id: user.id }, data: { lastLoginAt: new Date() } });
  await writeSession({ uid: user.id, v: user.sessionVersion });

  const next = String(formData.get("next") ?? "");
  redirect(next.startsWith("/admin") && !next.startsWith("//") ? next : "/admin");
}

export async function logout() {
  await clearSession();
  redirect("/admin/login");
}
