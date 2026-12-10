import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ tone = "red", className }: { tone?: "red" | "white"; className?: string }) {
  return (
    <Link
      href="/"
      className={cn("group inline-flex flex-col items-start gap-1", className)}
      aria-label="RED Façade Engineering, home"
    >
      <Image
        src={tone === "red" ? "/images/brand/red-logo.png" : "/images/brand/red-logo-white.png"}
        alt=""
        width={813}
        height={216}
        priority
        sizes="96px"
        className="h-[1.6rem] w-auto"
      />
      <span
        className={cn(
          "text-[0.56rem] leading-none font-bold tracking-[0.2em] uppercase",
          tone === "red" ? "text-ink" : "text-white",
        )}
      >
        Façade Engineering
      </span>
    </Link>
  );
}
