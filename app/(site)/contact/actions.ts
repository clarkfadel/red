"use server";

import { after } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { sendMail } from "@/lib/mail";
import { clientIp, hit } from "@/lib/rate-limit";
import { siteUrl } from "@/lib/site";

const FIELDS = ["name", "email", "phone", "company", "service", "location", "message"] as const;
type Field = (typeof FIELDS)[number];

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Partial<Record<Field, string>>;
  values?: Partial<Record<Field, string>>;
};

const optional = (max: number) =>
  z
    .string()
    .trim()
    .max(max, `Please keep this under ${max} characters.`)
    .transform((v) => (v === "" ? null : v));

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(120, "Please keep this under 120 characters."),
  email: z.string().trim().toLowerCase().max(200, "That email address is too long.").pipe(z.email("Please enter a valid email address.")),
  phone: optional(40).refine((v) => v === null || /^[+()\d\s.-]{6,}$/.test(v), "Please enter a valid phone number."),
  company: optional(160),
  service: optional(120),
  location: optional(160),
  message: z
    .string()
    .trim()
    .min(10, "Please tell us a little more about the project (10 characters or more).")
    .max(5000, "Please keep the message under 5,000 characters."),
});

export async function submitEnquiry(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const values = Object.fromEntries(FIELDS.map((f) => [f, String(formData.get(f) ?? "")])) as Record<Field, string>;

  // Bots fill every field, including this hidden one. Pretend it worked.
  if (String(formData.get("website") ?? "").trim() !== "") {
    return { status: "success" };
  }

  const tooMany: ContactState = {
    status: "error",
    message: "Too many messages from your connection. Please try again in a few minutes, or email us directly.",
    values,
  };
  const ip = await clientIp();
  // A loose cap on attempts, so fixing a few typos never locks anyone out…
  if (!hit(`enquiry-attempt:${ip}`, 30, 10 * 60 * 1000)) return tooMany;

  const parsed = schema.safeParse(values);
  if (!parsed.success) {
    const errors: Partial<Record<Field, string>> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as Field | undefined;
      if (key && !errors[key]) errors[key] = issue.message;
    }
    return { status: "error", message: "Please check the highlighted fields.", errors, values };
  }

  // …and a tight cap on enquiries actually stored.
  if (!hit(`enquiry:${ip}`, 5, 10 * 60 * 1000)) return tooMany;

  const data = parsed.data;
  try {
    const enquiry = await db.enquiry.create({ data });
    after(async () => {
      const settings = await db.siteSettings.findUnique({ where: { id: 1 } });
      const to = settings?.notifyEmail || settings?.email;
      if (!to) return;
      await sendMail({
        to,
        replyTo: data.email,
        subject: `New project enquiry from ${data.name}`,
        text: [
          `Name: ${data.name}`,
          `Email: ${data.email}`,
          data.phone && `Phone: ${data.phone}`,
          data.company && `Company: ${data.company}`,
          data.service && `Service: ${data.service}`,
          data.location && `Project location: ${data.location}`,
          "",
          data.message,
          "",
          `Open in admin: ${siteUrl()}/admin/enquiries/${enquiry.id}`,
        ]
          .filter((line) => line !== null && line !== undefined)
          .join("\n"),
      });
    });
  } catch (error) {
    console.error("[enquiry] could not save:", error);
    return {
      status: "error",
      message: "Something went wrong on our side and your message was not sent. Please try again or email us directly.",
      values,
    };
  }

  return { status: "success" };
}
