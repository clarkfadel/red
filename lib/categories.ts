import type { ProjectCategory } from "@/generated/prisma/enums";

export const CATEGORY_LABELS: Record<ProjectCategory, string> = {
  DESIGN_ENGINEERING: "Design & engineering",
  CONTRACTING: "Contractor support",
  CONSULTANCY: "Consultancy",
};

export const CATEGORY_ORDER: ProjectCategory[] = ["DESIGN_ENGINEERING", "CONTRACTING", "CONSULTANCY"];

export function isCategory(value: unknown): value is ProjectCategory {
  return typeof value === "string" && value in CATEGORY_LABELS;
}
