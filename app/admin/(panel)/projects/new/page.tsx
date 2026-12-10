import type { Metadata } from "next";
import Link from "next/link";
import { AdminHeader } from "@/components/admin/ui";
import { ArrowLeft } from "@/components/icons";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import { ProjectForm, type ProjectFormValues } from "../ProjectForm";

// Kept here, not in the client file: values exported from a "use client" module are not plain objects on the server.
const emptyProject: ProjectFormValues = {
  title: "",
  slug: "",
  location: "",
  category: "DESIGN_ENGINEERING",
  scope: "",
  role: "",
  summary: "",
  challenge: "",
  solutions: [],
  featured: false,
  published: true,
  sortOrder: 0,
};

export const metadata: Metadata = { title: "Add project" };

export default async function NewProjectPage() {
  await requireAdmin();
  const last = await db.project.findFirst({ orderBy: { sortOrder: "desc" }, select: { sortOrder: true } });

  return (
    <>
      <AdminHeader
        back={
          <Link href="/admin/projects" className="mb-3 inline-flex items-center gap-1.5 text-sm text-muted hover:text-red">
            <ArrowLeft size={14} /> All projects
          </Link>
        }
        title="Add project"
        description="Fill in the details, then add photos and drawings on the next screen."
      />
      <div className="border border-line bg-white p-5 sm:p-8">
        <ProjectForm id={null} values={{ ...emptyProject, sortOrder: (last?.sortOrder ?? 0) + 10 }} />
      </div>
    </>
  );
}
