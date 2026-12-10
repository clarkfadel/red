import type { ReactNode } from "react";
import type { EnquiryStatus } from "@/generated/prisma/enums";
import { cn } from "@/lib/utils";

export const STATUS_LABELS: Record<EnquiryStatus, string> = {
  NEW: "New",
  IN_PROGRESS: "In progress",
  CLOSED: "Closed",
};

export function StatusBadge({ status }: { status: EnquiryStatus }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2 py-0.5 text-xs font-semibold whitespace-nowrap",
        status === "NEW" && "bg-red-soft text-red-dark",
        status === "IN_PROGRESS" && "bg-amber-50 text-amber-800",
        status === "CLOSED" && "bg-paper-2 text-muted",
      )}
    >
      <span
        aria-hidden
        className={cn(
          "size-1.5 rounded-full",
          status === "NEW" && "bg-red",
          status === "IN_PROGRESS" && "bg-amber-500",
          status === "CLOSED" && "bg-subtle",
        )}
      />
      {STATUS_LABELS[status]}
    </span>
  );
}

export function AdminHeader({
  title,
  description,
  actions,
  back,
}: {
  title: string;
  description?: ReactNode;
  actions?: ReactNode;
  back?: ReactNode;
}) {
  return (
    <div className="mb-8 flex flex-col gap-4 border-b border-line pb-6 sm:flex-row sm:items-end sm:justify-between">
      <div>
        {back}
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{title}</h1>
        {description && <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-muted">{description}</p>}
      </div>
      {actions && <div className="flex shrink-0 flex-wrap gap-2">{actions}</div>}
    </div>
  );
}

export function Panel({ title, children, className }: { title?: string; children: ReactNode; className?: string }) {
  return (
    <section className={cn("border border-line bg-white", className)}>
      {title && <h2 className="border-b border-line px-5 py-3.5 text-sm font-bold">{title}</h2>}
      <div className="p-5 sm:p-6">{children}</div>
    </section>
  );
}

export function Notice({ children }: { children: ReactNode }) {
  return (
    <div role="status" className="mb-6 border-l-2 border-emerald-600 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
      {children}
    </div>
  );
}
