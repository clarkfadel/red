import Link from "next/link";
import { Suspense } from "react";
import { Logo } from "@/components/site/Logo";
import { MobileMenu } from "@/components/site/MobileMenu";
import { NavLinks, NavLinksStatic } from "@/components/site/NavLinks";

export function Header() {
  // Solid background on purpose: a backdrop-filter here would trap the fixed mobile menu inside the header.
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white">
      <div className="shell flex h-[4.5rem] items-center justify-between gap-6">
        <Logo />
        <nav aria-label="Main" className="hidden lg:block">
          <Suspense fallback={<NavLinksStatic />}>
            <NavLinks />
          </Suspense>
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/contact" className="btn-primary hidden min-h-10 px-5 sm:inline-flex">
            Start a project
          </Link>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
