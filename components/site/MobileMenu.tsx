"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Close, Menu } from "@/components/icons";
import { nav } from "@/lib/content";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        className="-mr-2 inline-flex size-11 items-center justify-center text-ink"
      >
        <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        {open ? <Close size={24} /> : <Menu size={24} />}
      </button>

      {open && (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 top-[4.5rem] bottom-0 z-40 overflow-y-auto border-t border-line bg-white"
        >
          <nav aria-label="Mobile" className="shell flex flex-col py-6">
            <ul className="divide-y divide-line border-b border-line">
              {[{ href: "/", label: "Home" }, ...nav].map((item, i) => (
                <li key={item.href} className="animate-fade-up" style={{ animationDelay: `${i * 40}ms` }}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between py-4 text-2xl font-semibold tracking-tight text-ink hover:text-red"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/contact" onClick={() => setOpen(false)} className="btn-primary mt-8 w-full">
              Start a project
            </Link>
          </nav>
        </div>
      )}
    </div>
  );
}
