"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import type { OrgChart } from "@/lib/content";
import { cn } from "@/lib/utils";

function Box({ role, text, tone }: { role: string; text: string; tone: "lead" | "middle" | "team" }) {
  return (
    <div
      className={cn(
        "flex h-full flex-col justify-center px-4 py-3.5 text-center",
        tone === "lead" && "bg-red text-white",
        tone === "middle" && "border border-red/50 bg-paper-2",
        tone === "team" && "border border-line bg-white",
      )}
    >
      <p className={cn("leading-snug font-bold", tone === "lead" ? "text-lg" : "text-[0.95rem] text-ink")}>{role}</p>
      <p className={cn("mt-1 text-[0.8rem] leading-snug", tone === "lead" ? "text-white/80" : "text-muted")}>{text}</p>
    </div>
  );
}

/** Tabbed organisation charts (design, engineering, consultancy, site supervision). */
export function OrgCharts({ charts }: { charts: OrgChart[] }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);
  const id = useId();
  const chart = charts[active]!;

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const keys: Record<string, number> = { ArrowRight: 1, ArrowLeft: -1 };
    if (event.key in keys) {
      event.preventDefault();
      const next = (active + keys[event.key]! + charts.length) % charts.length;
      setActive(next);
      tabs.current[next]?.focus();
    }
  };

  return (
    <div>
      <div role="tablist" aria-label="Organisation charts" className="-mx-5 flex gap-1 overflow-x-auto border-b border-line px-5 sm:mx-0 sm:px-0">
        {charts.map((c, i) => (
          <button
            key={c.key}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            id={`${id}-tab-${i}`}
            role="tab"
            type="button"
            aria-selected={i === active}
            aria-controls={`${id}-panel`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            onKeyDown={onKeyDown}
            className={cn(
              "relative shrink-0 px-4 py-3 text-sm font-semibold transition-colors",
              i === active
                ? "text-ink after:absolute after:inset-x-0 after:-bottom-px after:h-0.5 after:bg-red"
                : "text-muted hover:text-ink",
            )}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-tab-${active}`} className="pt-10" key={chart.key}>
        <p className="max-w-2xl text-[1.05rem] text-muted">{chart.description}</p>

        <div className="mt-10 animate-fade-up">
          <div className="mx-auto max-w-xs">
            <Box {...chart.lead} tone="lead" />
          </div>
          <div aria-hidden className="mx-auto h-8 w-px bg-line" />
          <div className="relative">
            <div aria-hidden className="absolute top-0 right-[16.66%] left-[16.66%] hidden h-px bg-line md:block" />
            <ul className="grid gap-3 md:grid-cols-3 md:gap-6 md:pt-8">
              {chart.middle.map((m) => (
                <li key={m.role} className="relative">
                  <span aria-hidden className="absolute -top-8 left-1/2 hidden h-8 w-px bg-line md:block" />
                  <Box {...m} tone="middle" />
                </li>
              ))}
            </ul>
          </div>
          <div aria-hidden className="mx-auto h-8 w-px bg-line" />
          <div className="relative">
            <div aria-hidden className="absolute top-0 right-[12.5%] left-[12.5%] hidden h-px bg-line lg:block" />
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5 lg:pt-8">
              {chart.team.map((t) => (
                <li key={t.role} className="relative">
                  <span aria-hidden className="absolute -top-8 left-1/2 hidden h-8 w-px bg-line lg:block" />
                  <Box {...t} tone="team" />
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-8 text-sm text-subtle">{chart.note}</p>
      </div>
    </div>
  );
}
