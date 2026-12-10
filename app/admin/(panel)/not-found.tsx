import Link from "next/link";

export default function AdminNotFound() {
  return (
    <div className="border border-line bg-white px-6 py-16 text-center">
      <h1 className="text-2xl font-bold tracking-tight">Not found</h1>
      <p className="mt-2 text-sm text-muted">This item may have been deleted.</p>
      <Link href="/admin" className="btn-dark mt-6 min-h-10">
        Back to dashboard
      </Link>
    </div>
  );
}
