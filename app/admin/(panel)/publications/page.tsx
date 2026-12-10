import type { Metadata } from "next";
import Link from "next/link";
import { AdminHeader, Notice } from "@/components/admin/ui";
import { ArrowUpRight } from "@/components/icons";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import { PublicationForm } from "./PublicationForm";

export const metadata: Metadata = { title: "Publications" };

export default async function AdminPublicationsPage({ searchParams }: PageProps<"/admin/publications">) {
  await requireAdmin();
  const { created, deleted } = await searchParams;
  const publications = await db.publication.findMany({ orderBy: [{ year: "desc" }, { createdAt: "asc" }] });

  return (
    <>
      <AdminHeader title="Publications" description="Articles and papers listed on the Insights page, newest year first." />
      {created && <Notice>Publication added.</Notice>}
      {deleted && <Notice>Publication deleted.</Notice>}

      <div className="grid gap-6 xl:grid-cols-5">
        <div className="xl:col-span-3">
          {publications.length === 0 ? (
            <div className="border border-line bg-white px-5 py-14 text-center text-sm text-muted">No publications yet.</div>
          ) : (
            <ul className="divide-y divide-line border border-line bg-white">
              {publications.map((p) => (
                <li key={p.id} className="flex items-start gap-4 px-5 py-4">
                  <span className="w-12 shrink-0 pt-0.5 text-sm font-bold text-red tabular-nums">{p.year}</span>
                  <div className="min-w-0 flex-1">
                    <Link href={`/admin/publications/${p.id}`} className="font-semibold hover:text-red">
                      {p.title}
                    </Link>
                    <p className="mt-0.5 flex flex-wrap items-center gap-2 text-sm text-muted">
                      {p.outlet}
                      {!p.published && <span className="bg-paper-2 px-2 py-0.5 text-xs font-semibold">Hidden</span>}
                    </p>
                  </div>
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 text-subtle hover:text-red"
                  >
                    <ArrowUpRight />
                    <span className="sr-only">Open article</span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
        <section className="border border-line bg-white xl:col-span-2 xl:self-start">
          <h2 className="border-b border-line px-5 py-3.5 text-sm font-bold">Add a publication</h2>
          <div className="p-5">
            <PublicationForm
              id={null}
              values={{ title: "", year: "", outlet: "LinkedIn", url: "", published: true }}
            />
          </div>
        </section>
      </div>
    </>
  );
}
