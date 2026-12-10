import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "@/components/icons";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main" className="flex flex-1 items-center">
        <div className="shell py-24 sm:py-32">
          <p className="eyebrow">Error 404</p>
          <h1 className="display-title mt-5 max-w-3xl">This page could not be found.</h1>
          <p className="lead mt-6 max-w-xl">The link may be out of date, or the page may have moved.</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/" className="btn-primary">
              Back to home <ArrowRight size={16} />
            </Link>
            <Link href="/projects" className="btn-outline">
              View projects
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
