import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { deletePublication } from "@/app/admin/actions/publications";
import { ConfirmButton } from "@/components/admin/buttons";
import { AdminHeader } from "@/components/admin/ui";
import { ArrowLeft } from "@/components/icons";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import { PublicationForm } from "../PublicationForm";

export const metadata: Metadata = { title: "Edit publication" };

export default async function EditPublicationPage({ params }: PageProps<"/admin/publications/[id]">) {
  await requireAdmin();
  const { id } = await params;
  const publication = await db.publication.findUnique({ where: { id } });
  if (!publication) notFound();

  return (
    <>
      <AdminHeader
        back={
          <Link href="/admin/publications" className="mb-3 inline-flex items-center gap-1.5 text-sm text-muted hover:text-red">
            <ArrowLeft size={14} /> All publications
          </Link>
        }
        title="Edit publication"
      />
      <div className="grid gap-6 lg:grid-cols-3">
        <section className="border border-line bg-white p-5 sm:p-6 lg:col-span-2">
          <PublicationForm
            id={publication.id}
            values={{
              title: publication.title,
              year: publication.year,
              outlet: publication.outlet,
              url: publication.url,
              published: publication.published,
            }}
          />
        </section>
        <section className="self-start border border-red/30 bg-white p-5">
          <h2 className="text-sm font-bold">Delete publication</h2>
          <p className="mt-1 mb-4 text-sm text-muted">Removes it from the Insights page for good.</p>
          <ConfirmButton
            action={deletePublication.bind(null, publication.id)}
            confirm={`Delete “${publication.title}”?`}
            pendingText="Deleting…"
          >
            Delete publication
          </ConfirmButton>
        </section>
      </div>
    </>
  );
}
