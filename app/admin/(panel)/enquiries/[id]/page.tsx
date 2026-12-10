import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { deleteEnquiry } from "@/app/admin/actions/enquiries";
import { ConfirmButton } from "@/components/admin/buttons";
import { AdminHeader, StatusBadge } from "@/components/admin/ui";
import { ArrowLeft, Mail, Phone } from "@/components/icons";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import { formatDateTime, telHref } from "@/lib/utils";
import { EnquiryForm } from "./EnquiryForm";

export const metadata: Metadata = { title: "Enquiry" };

export default async function EnquiryPage({ params }: PageProps<"/admin/enquiries/[id]">) {
  await requireAdmin();
  const { id } = await params;
  const enquiry = await db.enquiry.findUnique({ where: { id } });
  if (!enquiry) notFound();

  const details: Array<[string, string | null]> = [
    ["Email", enquiry.email],
    ["Phone", enquiry.phone],
    ["Company", enquiry.company],
    ["Service needed", enquiry.service],
    ["Project location", enquiry.location],
    ["Received", formatDateTime(enquiry.createdAt)],
  ];

  const replySubject = encodeURIComponent("Re: your project enquiry to RED Façade Engineering");

  return (
    <>
      <AdminHeader
        back={
          <Link href="/admin/enquiries" className="mb-3 inline-flex items-center gap-1.5 text-sm text-muted hover:text-red">
            <ArrowLeft size={14} /> All enquiries
          </Link>
        }
        title={enquiry.name}
        description={<StatusBadge status={enquiry.status} />}
        actions={
          <>
            <a href={`mailto:${enquiry.email}?subject=${replySubject}`} className="btn-primary min-h-10">
              <Mail size={16} /> Reply by email
            </a>
            {enquiry.phone && (
              <a href={telHref(enquiry.phone)} className="btn-outline min-h-10">
                <Phone size={16} /> Call
              </a>
            )}
          </>
        }
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <section className="border border-line bg-white">
            <h2 className="border-b border-line px-5 py-3.5 text-sm font-bold">Message</h2>
            <p className="px-5 py-5 leading-relaxed whitespace-pre-wrap text-ink-2">{enquiry.message}</p>
          </section>
          <section className="border border-line bg-white">
            <h2 className="border-b border-line px-5 py-3.5 text-sm font-bold">Follow-up</h2>
            <div className="p-5">
              <EnquiryForm id={enquiry.id} status={enquiry.status} notes={enquiry.notes ?? ""} />
            </div>
          </section>
        </div>

        <aside className="space-y-6">
          <section className="border border-line bg-white">
            <h2 className="border-b border-line px-5 py-3.5 text-sm font-bold">Details</h2>
            <dl className="divide-y divide-line">
              {details.map(([label, value]) => (
                <div key={label} className="px-5 py-3">
                  <dt className="text-xs font-semibold text-subtle">{label}</dt>
                  <dd className="mt-0.5 text-sm break-words">{value || <span className="text-subtle">Not given</span>}</dd>
                </div>
              ))}
            </dl>
          </section>
          <ConfirmButton
            action={deleteEnquiry.bind(null, enquiry.id)}
            confirm={`Delete the enquiry from ${enquiry.name}? This cannot be undone.`}
            className="btn-danger w-full"
            pendingText="Deleting…"
          >
            Delete enquiry
          </ConfirmButton>
        </aside>
      </div>
    </>
  );
}
