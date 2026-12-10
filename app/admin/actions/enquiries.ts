"use server";

import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import type { FormState } from "@/lib/form";

const STATUSES = ["NEW", "IN_PROGRESS", "CLOSED"] as const;
type Status = (typeof STATUSES)[number];

export async function updateEnquiry(id: string, _prev: FormState, formData: FormData): Promise<FormState> {
  await requireAdmin();
  const status = String(formData.get("status") ?? "");
  const notes = String(formData.get("notes") ?? "").trim();
  if (!STATUSES.includes(status as Status)) return { message: "Choose a valid status." };
  if (notes.length > 5000) return { errors: { notes: "Notes must be under 5,000 characters." } };

  const result = await db.enquiry.updateMany({
    where: { id },
    data: { status: status as Status, notes: notes || null },
  });
  if (result.count === 0) return { message: "This enquiry no longer exists." };
  refresh();
  return { ok: true, message: "Saved." };
}

export async function setEnquiryStatus(id: string, status: Status) {
  await requireAdmin();
  if (!STATUSES.includes(status)) return;
  await db.enquiry.updateMany({ where: { id }, data: { status } });
  refresh();
}

export async function deleteEnquiry(id: string) {
  await requireAdmin();
  await db.enquiry.deleteMany({ where: { id } });
  redirect("/admin/enquiries");
}
