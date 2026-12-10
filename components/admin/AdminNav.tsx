"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export const adminLinks = [
  { href: "/admin", label: "Dashboard", exact: true },
  { href: "/admin/enquiries", label: "Enquiries" },
  { href: "/admin/projects", label: "Projects" },
  { href: "/admin/publications", label: "Publications" },
  { href: "/admin/settings", label: "Site settings" },
  { href: "/admin/account", label: "Account & admins" },
];

const base =
  "flex shrink-0 items-center px-3 py-2 text-sm font-medium transition-colors lg:border-l-2 lg:px-4 lg:py-2.5";

export function AdminNav() {
  const pathname = usePathname();
  return (
    <ul className="flex gap-1 lg:flex-col lg:gap-0.5">
      {adminLinks.map((link) => {
        const active = link.exact ? pathname === link.href : pathname.startsWith(link.href);
        return (
          <li key={link.href}>
            <Link
              href={link.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                base,
                active
                  ? "bg-white/10 text-white lg:border-red"
                  : "text-white/65 hover:bg-white/5 hover:text-white lg:border-transparent",
              )}
            >
              {link.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export function AdminNavStatic() {
  return (
    <ul className="flex gap-1 lg:flex-col lg:gap-0.5">
      {adminLinks.map((link) => (
        <li key={link.href}>
          <Link href={link.href} className={cn(base, "text-white/65 hover:text-white lg:border-transparent")}>
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
