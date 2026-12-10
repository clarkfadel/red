import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "@/components/icons";
import { AdminHeader, StatusBadge } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import { mailConfigured } from "@/lib/mail";
import { formatDateTime } from "@/lib/utils";

export const metadata: Metadata = { title: "Dashboard" };

export default async function DashboardPage() {
  const admin = await requireAdmin();
  const [newCount, openCount, totalEnquiries, projects, published, publications, recent] = await Promise.all([
    db.enquiry.count({ where: { status: "NEW" } }),
    db.enquiry.count({ where: { status: "IN_PROGRESS" } }),
    db.enquiry.count(),
    db.project.count(),
    db.project.count({ where: { published: true } }),
    db.publication.count(),
    db.enquiry.findMany({ orderBy: { createdAt: "desc" }, take: 6 }),
  ]);

  const cards = [
    { label: "New enquiries", value: newCount, href: "/admin/enquiries?status=NEW", accent: newCount > 0 },
    { label: "In progress", value: openCount, href: "/admin/enquiries?status=IN_PROGRESS" },
    { label: "Projects on the website", value: `${published} / ${projects}`, href: "/admin/projects" },
    { label: "Publications", value: publications, href: "/admin/publications" },
  ];

  return (
    <>
      <AdminHeader
        title={`Welcome back, ${admin.name.split(" ")[0]}`}
        description="Everything on the website in one place. Changes you save here appear on the website straight away."
      />

      {!mailConfigured() && (
        <p className="mb-6 border-l-2 border-amber-500 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          Email alerts are off, so new enquiries only appear here. To get an email for each one, set the SMTP
          settings described in the README.
        </p>
      )}

      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => (
          <li key={card.label}>
            <Link
              href={card.href}
              className="group block border border-line bg-white p-5 transition-colors hover:border-ink"
            >
              <p className="text-sm text-muted">{card.label}</p>
              <p className={`mt-2 text-4xl font-bold tracking-tight tabular-nums ${card.accent ? "text-red" : ""}`}>
                {card.value}
              </p>
            </Link>
          </li>
        ))}
      </ul>

      <section className="mt-8 border border-line bg-white">
        <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
          <h2 className="text-sm font-bold">Latest enquiries</h2>
          <Link href="/admin/enquiries" className="link-arrow">
            All {totalEnquiries} <ArrowRight size={14} />
          </Link>
        </div>
        {recent.length === 0 ? (
          <p className="px-5 py-10 text-center text-sm text-muted">
            No enquiries yet. Messages sent through the contact form will appear here.
          </p>
        ) : (
          <ul className="divide-y divide-line">
            {recent.map((e) => (
              <li key={e.id}>
                <Link
                  href={`/admin/enquiries/${e.id}`}
                  className="flex flex-col gap-1 px-5 py-4 hover:bg-paper-2 sm:flex-row sm:items-center sm:gap-4"
                >
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold">
                      {e.name}
                      {e.company && <span className="font-normal text-muted"> · {e.company}</span>}
                    </p>
                    <p className="truncate text-sm text-muted">{e.message}</p>
                  </div>
                  <div className="flex shrink-0 items-center gap-3">
                    <span className="text-xs text-subtle">{formatDateTime(e.createdAt)}</span>
                    <StatusBadge status={e.status} />
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {[
          { href: "/admin/projects/new", label: "Add a project", text: "Case study, photos and drawings." },
          { href: "/admin/publications", label: "Add a publication", text: "Link a new article or paper." },
          { href: "/admin/settings", label: "Update contact details", text: "Email, phone, location, LinkedIn." },
        ].map((q) => (
          <Link key={q.href} href={q.href} className="group border border-line bg-white p-5 hover:border-ink">
            <p className="flex items-center gap-2 font-semibold group-hover:text-red">
              {q.label} <ArrowRight size={14} />
            </p>
            <p className="mt-1 text-sm text-muted">{q.text}</p>
          </Link>
        ))}
      </div>
    </>
  );
}
