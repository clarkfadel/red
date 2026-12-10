import type { z } from "zod";

/** Shape returned by every admin form action. */
export type FormState = {
  ok?: boolean;
  message?: string;
  errors?: Record<string, string>;
};

export const idleState: FormState = {};

export function fieldErrors(error: z.ZodError): Record<string, string> {
  const errors: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!errors[key]) errors[key] = issue.message;
  }
  return errors;
}

export function text(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

export function checkbox(formData: FormData, key: string) {
  return formData.get(key) === "on";
}
