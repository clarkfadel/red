import type { Metadata } from "next";
import Link from "next/link";
import { AdminHeader, STATUS_LABELS, StatusBadge } from "@/components/admin/ui";
import type { EnquiryStatus } from "@/generated/prisma/enums";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import { cn, formatDateTime } from "@/lib/utils";

export const metadata: Metadata = { title: "Enquiries" };

const FILTERS: Array<{ value: EnquiryStatus | "ALL"; label: string }> = [
  { value: "ALL", label: "All" },
  { value: "NEW", label: STATUS_LABELS.NEW },
  { value: "IN_PROGRESS", label: STATUS_LABELS.IN_PROGRESS },
  { value: "CLOSED", label: STATUS_LABELS.CLOSED },
];

const PAGE_SIZE = 25;

export default async function EnquiriesPage({ searchParams }: PageProps<"/admin/enquiries">) {
  await requireAdmin();
  const params = await searchParams;
  const statusParam = typeof params.status === "string" ? params.status : "ALL";
  const status = FILTERS.some((f) => f.value === statusParam) ? (statusParam as EnquiryStatus | "ALL") : "ALL";
  const page = Math.max(1, Number.parseInt(typeof params.page === "string" ? params.page : "1", 10) || 1);
  const q = typeof params.q === "string" ? params.q.trim().slice(0, 100) : "";

  const where = {
    ...(status === "ALL" ? {} : { status }),
    ...(q
      ? {
          OR: [
            { name: { contains: q, mode: "insensitive" as const } },
            { email: { contains: q, mode: "insensitive" as const } },
            { company: { contains: q, mode: "insensitive" as const } },
            { message: { contains: q, mode: "insensitive" as const } },
          ],
        }
      : {}),
  };

  const [enquiries, total, counts] = await Promise.all([
    db.enquiry.findMany({ where, orderBy: { createdAt: "desc" }, skip: (page - 1) * PAGE_SIZE, take: PAGE_SIZE }),
    db.enquiry.count({ where }),
    db.enquiry.groupBy({ by: ["status"], _count: { _all: true } }),
  ]);
  const countFor = (value: EnquiryStatus | "ALL") =>
    value === "ALL"
      ? counts.reduce((sum, c) => sum + c._count._all, 0)
      : (counts.find((c) => c.status === value)?._count._all ?? 0);
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  const href = (next: Record<string, string | number | undefined>) => {
    const sp = new URLSearchParams();
    const merged = { status: status === "ALL" ? undefined : status, q: q || undefined, page: undefined, ...next };
    for (const [k, v] of Object.entries(merged)) {
      if (v === undefined || v === "" || (k === "page" && Number(v) <= 1)) continue;
      sp.set(k, String(v));
    }
    const s = sp.toString();
    return s ? `/admin/enquiries?${s}` : "/admin/enquiries";
  };

  return (
    <>
      <AdminHeader title="Enquiries" description="Messages sent through the contact form on the website." />

      <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <nav aria-label="Filter by status" className="flex flex-wrap gap-1">
          {FILTERS.map((f) => (
            <Link
              key={f.value}
              href={href({ status: f.value === "ALL" ? undefined : f.value })}
              aria-current={status === f.value ? "page" : undefined}
              className={cn(
                "inline-flex items-center gap-2 border px-3 py-1.5 text-sm font-medium",
                status === f.value ? "border-ink bg-ink text-white" : "border-line bg-white hover:border-ink",
              )}
            >
              {f.label}
              <span className={cn("text-xs tabular-nums", status === f.value ? "text-white/60" : "text-subtle")}>
                {countFor(f.value)}
              </span>
            </Link>
          ))}
        </nav>
        <form action="/admin/enquiries" className="flex gap-2" role="search">
          {status !== "ALL" && <input type="hidden" name="status" value={status} />}
          <label htmlFor="q" className="sr-only">
            Search enquiries
          </label>
          <input id="q" name="q" type="search" defaultValue={q} placeholder="Search name, email, message…" className="field min-w-0 py-2 md:w-72" />
          <button type="submit" className="btn-dark min-h-0 px-4 py-2">
            Search
          </button>
        </form>
      </div>

      {enquiries.length === 0 ? (
        <div className="border border-line bg-white px-5 py-14 text-center text-sm text-muted">
          {q || status !== "ALL" ? "No enquiries match this filter." : "No enquiries yet. They will appear here as soon as someone uses the contact form."}
        </div>
      ) : (
        <div className="overflow-x-auto border border-line bg-white">
          <table className="w-full min-w-[44rem] text-left text-sm">
            <thead className="border-b border-line bg-paper-2 text-xs font-semibold tracking-wide text-muted uppercase">
              <tr>
                <th scope="col" className="px-4 py-3">From</th>
                <th scope="col" className="px-4 py-3">Service</th>
                <th scope="col" className="px-4 py-3">Received</th>
                <th scope="col" className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {enquiries.map((e) => (
                <tr key={e.id} className="group hover:bg-paper-2">
                  <td className="px-4 py-3.5">
                    <Link href={`/admin/enquiries/${e.id}`} className="font-semibold group-hover:text-red">
                      {e.name}
                    </Link>
                    <p className="text-muted">{[e.company, e.email].filter(Boolean).join(" · ")}</p>
                  </td>
                  <td className="px-4 py-3.5 text-ink-2">{e.service ?? <span className="text-subtle">Not given</span>}</td>
                  <td className="px-4 py-3.5 whitespace-nowrap text-muted">{formatDateTime(e.createdAt)}</td>
                  <td className="px-4 py-3.5">
                    <StatusBadge status={e.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {pages > 1 && (
        <nav aria-label="Pages" className="mt-5 flex items-center justify-between text-sm">
          <span className="text-muted">
            Page {page} of {pages}
          </span>
          <div className="flex gap-2">
            {page > 1 && (
              <Link href={href({ page: page - 1 })} className="btn-outline min-h-0 px-4 py-2">
                Previous
              </Link>
            )}
            {page < pages && (
              <Link href={href({ page: page + 1 })} className="btn-outline min-h-0 px-4 py-2">
                Next
              </Link>
            )}
          </div>
        </nav>
      )}
    </>
  );
}
