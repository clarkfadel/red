"use client";

import Link from "next/link";

export default function SiteError({ retry }: { error: Error & { digest?: string }; retry: () => void }) {
  return (
    <div className="shell py-24 sm:py-32">
      <p className="eyebrow">Something went wrong</p>
      <h1 className="display-title mt-5 max-w-3xl">This page could not be loaded.</h1>
      <p className="lead mt-6 max-w-xl">Please try again. If the problem continues, come back in a few minutes.</p>
      <div className="mt-10 flex flex-wrap gap-3">
        <button type="button" onClick={() => retry()} className="btn-primary">
          Try again
        </button>
        <Link href="/" className="btn-outline">
          Back to home
        </Link>
      </div>
    </div>
  );
}
