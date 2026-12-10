import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AdminHeader, Notice } from "@/components/admin/ui";
import { CATEGORY_LABELS } from "@/lib/categories";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";

export const metadata: Metadata = { title: "Projects" };

export default async function AdminProjectsPage({ searchParams }: PageProps<"/admin/projects">) {
  await requireAdmin();
  const { deleted } = await searchParams;
  const projects = await db.project.findMany({
    orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    include: {
      images: { orderBy: { sortOrder: "asc" }, take: 1, select: { src: true } },
      _count: { select: { images: true } },
    },
  });

  return (
    <>
      <AdminHeader
        title="Projects"
        description="Case studies and project references shown on the website. Lower order numbers appear first."
        actions={
          <Link href="/admin/projects/new" className="btn-primary min-h-10">
            Add project
          </Link>
        }
      />
      {deleted && <Notice>The project was deleted.</Notice>}

      {projects.length === 0 ? (
        <div className="border border-line bg-white px-5 py-14 text-center text-sm text-muted">
          No projects yet.{" "}
          <Link href="/admin/projects/new" className="font-semibold text-red">
            Add the first one
          </Link>
          .
        </div>
      ) : (
        <div className="overflow-x-auto border border-line bg-white">
          <table className="w-full min-w-[46rem] text-left text-sm">
            <thead className="border-b border-line bg-paper-2 text-xs font-semibold tracking-wide text-muted uppercase">
              <tr>
                <th scope="col" className="px-4 py-3">Project</th>
                <th scope="col" className="px-4 py-3">Type</th>
                <th scope="col" className="px-4 py-3 text-right">Order</th>
                <th scope="col" className="px-4 py-3">Website</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {projects.map((p) => (
                <tr key={p.id} className="group hover:bg-paper-2">
                  <td className="px-4 py-3">
                    <Link href={`/admin/projects/${p.id}`} className="flex items-center gap-3">
                      <span className="relative block size-12 shrink-0 overflow-hidden bg-paper-2">
                        {p.images[0] && <Image src={p.images[0].src} alt="" fill sizes="48px" className="object-cover" />}
                      </span>
                      <span className="min-w-0">
                        <span className="block font-semibold group-hover:text-red">{p.title}</span>
                        <span className="block text-muted">
                          {p.location} · {p._count.images} {p._count.images === 1 ? "image" : "images"}
                        </span>
                      </span>
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-ink-2">{CATEGORY_LABELS[p.category]}</td>
                  <td className="px-4 py-3 text-right text-muted tabular-nums">{p.sortOrder}</td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-1.5">
                      {p.published ? (
                        <span className="bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-800">Shown</span>
                      ) : (
                        <span className="bg-paper-2 px-2 py-0.5 text-xs font-semibold text-muted">Hidden</span>
                      )}
                      {p.featured && <span className="bg-red-soft px-2 py-0.5 text-xs font-semibold text-red-dark">Home page</span>}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
