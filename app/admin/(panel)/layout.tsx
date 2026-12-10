import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { logout } from "@/app/admin/actions/auth";
import { AdminNav, AdminNavStatic } from "@/components/admin/AdminNav";
import { ArrowUpRight } from "@/components/icons";
import { getAdmin } from "@/lib/auth";

async function SignedInAs() {
  const admin = await getAdmin();
  if (!admin) return null;
  return (
    <div className="min-w-0">
      <p className="truncate text-sm font-semibold text-white">{admin.name}</p>
      <p className="truncate text-xs text-white/55">{admin.email}</p>
    </div>
  );
}

function PanelSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading" className="animate-pulse">
      <div className="h-8 w-56 bg-line" />
      <div className="mt-3 h-4 w-80 max-w-full bg-line" />
      <div className="mt-10 grid gap-4 sm:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-28 bg-white" />
        ))}
      </div>
      <div className="mt-6 h-64 bg-white" />
    </div>
  );
}

export default function PanelLayout({ children }: LayoutProps<"/admin">) {
  return (
    <div className="flex min-h-full flex-1 flex-col lg:flex-row">
      <aside className="bg-night text-white lg:sticky lg:top-0 lg:flex lg:h-dvh lg:w-64 lg:shrink-0 lg:flex-col">
        <div className="flex items-center justify-between gap-4 px-5 py-4 lg:block lg:px-6 lg:py-7">
          <Link href="/admin" className="inline-flex flex-col gap-1" aria-label="Admin dashboard">
            <Image src="/images/brand/red-logo-white.png" alt="" width={813} height={216} className="h-6 w-auto" />
            <span className="text-[0.55rem] font-bold tracking-[0.2em] text-white/70 uppercase">Website admin</span>
          </Link>
          <Link
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/70 hover:text-white lg:mt-6 lg:flex lg:w-fit"
          >
            View website <ArrowUpRight size={14} />
          </Link>
        </div>
        <nav aria-label="Admin" className="overflow-x-auto px-3 pb-3 lg:flex-1 lg:px-2 lg:pb-0">
          <Suspense fallback={<AdminNavStatic />}>
            <AdminNav />
          </Suspense>
        </nav>
        <div className="hidden border-t border-white/10 px-6 py-5 lg:block">
          <Suspense fallback={<div className="h-9" />}>
            <SignedInAs />
          </Suspense>
          <form action={logout} className="mt-3">
            <button type="submit" className="text-sm font-semibold text-white/70 hover:text-red">
              Sign out
            </button>
          </form>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-8 sm:px-8 lg:px-10 lg:py-10">
          <Suspense fallback={<PanelSkeleton />}>{children}</Suspense>
        </main>
        <div className="border-t border-line px-5 py-4 lg:hidden">
          <form action={logout}>
            <button type="submit" className="text-sm font-semibold text-muted hover:text-red">
              Sign out
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
