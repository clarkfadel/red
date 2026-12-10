"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav } from "@/lib/content";
import { cn } from "@/lib/utils";

const linkClass =
  "relative py-2 text-[0.9rem] font-medium text-ink-2 transition-colors hover:text-red after:absolute after:inset-x-0 after:-bottom-px after:h-0.5 after:origin-left after:scale-x-0 after:bg-red after:transition-transform after:duration-300 hover:after:scale-x-100";

/** Desktop navigation, with the current section underlined. */
export function NavLinks() {
  const pathname = usePathname();
  return (
    <ul className="flex items-center gap-8">
      {nav.map((item) => {
        const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(linkClass, active && "text-ink after:scale-x-100")}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

/** Same links without the active state: shown while the current path is not known yet. */
export function NavLinksStatic() {
  return (
    <ul className="flex items-center gap-8">
      {nav.map((item) => (
        <li key={item.href}>
          <Link href={item.href} className={linkClass}>
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
