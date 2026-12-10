import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { getAdmin } from "@/lib/auth";
import { LoginForm } from "./LoginForm";

export const metadata: Metadata = { title: "Sign in" };

/** Sends visitors who are already signed in straight to the dashboard. */
async function RedirectIfSignedIn() {
  if (await getAdmin()) redirect("/admin");
  return null;
}

export default function LoginPage() {
  return (
    <main className="flex flex-1 items-center justify-center px-5 py-16">
      <Suspense fallback={null}>
        <RedirectIfSignedIn />
      </Suspense>
      <div className="w-full max-w-sm">
        <Link href="/" className="inline-flex flex-col gap-1" aria-label="RED Façade Engineering, back to website">
          <Image src="/images/brand/red-logo.png" alt="" width={813} height={216} priority className="h-8 w-auto" />
          <span className="text-[0.6rem] font-bold tracking-[0.2em] uppercase">Façade Engineering</span>
        </Link>
        <div className="mt-8 border border-line bg-white p-7 sm:p-8">
          <h1 className="text-xl font-bold tracking-tight">Sign in to manage the website</h1>
          <p className="mt-1.5 text-sm text-muted">Enquiries, projects, publications and contact details.</p>
          <LoginForm />
        </div>
        <Link href="/" className="mt-6 inline-block text-sm text-muted hover:text-red">
          ← Back to the website
        </Link>
      </div>
    </main>
  );
}
