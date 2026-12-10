import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { deleteProject } from "@/app/admin/actions/projects";
import { ConfirmButton } from "@/components/admin/buttons";
import { AdminHeader, Notice } from "@/components/admin/ui";
import { ArrowLeft, ArrowUpRight } from "@/components/icons";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import { ProjectForm } from "../ProjectForm";
import { ImageManager } from "./ImageManager";

export const metadata: Metadata = { title: "Edit project" };

export default async function EditProjectPage({ params, searchParams }: PageProps<"/admin/projects/[id]">) {
  await requireAdmin();
  const [{ id }, { created }] = await Promise.all([params, searchParams]);
  const project = await db.project.findUnique({
    where: { id },
    include: { images: { orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }] } },
  });
  if (!project) notFound();

  return (
    <>
      <AdminHeader
        back={
          <Link href="/admin/projects" className="mb-3 inline-flex items-center gap-1.5 text-sm text-muted hover:text-red">
            <ArrowLeft size={14} /> All projects
          </Link>
        }
        title={project.title}
        description={project.published ? "Shown on the website." : "Hidden from the website."}
        actions={
          project.published ? (
            <Link href={`/projects/${project.slug}`} target="_blank" rel="noopener noreferrer" className="btn-outline min-h-10">
              View on website <ArrowUpRight size={16} />
            </Link>
          ) : undefined
        }
      />
      {created && <Notice>Project created. Now add photos and drawings below.</Notice>}

      <div className="grid gap-6 xl:grid-cols-5">
        <section className="border border-line bg-white xl:col-span-3">
          <h2 className="border-b border-line px-5 py-3.5 text-sm font-bold">Details</h2>
          <div className="p-5 sm:p-6">
            <ProjectForm
              id={project.id}
              values={{
                title: project.title,
                slug: project.slug,
                location: project.location,
                category: project.category,
                scope: project.scope,
                role: project.role ?? "",
                summary: project.summary ?? "",
                challenge: project.challenge ?? "",
                solutions: project.solutions,
                featured: project.featured,
                published: project.published,
                sortOrder: project.sortOrder,
              }}
            />
          </div>
        </section>

        <div className="space-y-6 xl:col-span-2">
          <section className="border border-line bg-white">
            <h2 className="border-b border-line px-5 py-3.5 text-sm font-bold">Photos and drawings</h2>
            <div className="p-5">
              <ImageManager
                projectId={project.id}
                images={project.images.map((img) => ({
                  id: img.id,
                  src: img.src,
                  alt: img.alt,
                  caption: img.caption ?? "",
                }))}
              />
            </div>
          </section>

          <section className="border border-red/30 bg-white p-5">
            <h2 className="text-sm font-bold">Delete project</h2>
            <p className="mt-1 mb-4 text-sm text-muted">Removes the project and its uploaded images for good.</p>
            <ConfirmButton
              action={deleteProject.bind(null, project.id)}
              confirm={`Delete “${project.title}” and all its images? This cannot be undone.`}
              pendingText="Deleting…"
            >
              Delete project
            </ConfirmButton>
          </section>
        </div>
      </div>
    </>
  );
}
