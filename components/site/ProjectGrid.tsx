"use client";

import { useState } from "react";
import { ProjectCard } from "@/components/site/ProjectCard";
import { CATEGORY_LABELS, CATEGORY_ORDER } from "@/lib/categories";
import type { ProjectCard as ProjectCardData } from "@/lib/data";
import { cn } from "@/lib/utils";

type Filter = "ALL" | ProjectCardData["category"];

export function ProjectGrid({ projects }: { projects: ProjectCardData[] }) {
  const [filter, setFilter] = useState<Filter>("ALL");
  const visible = filter === "ALL" ? projects : projects.filter((p) => p.category === filter);

  const options: Array<{ value: Filter; label: string; count: number }> = [
    { value: "ALL", label: "All projects", count: projects.length },
    ...CATEGORY_ORDER.map((c) => ({
      value: c as Filter,
      label: CATEGORY_LABELS[c],
      count: projects.filter((p) => p.category === c).length,
    })).filter((o) => o.count > 0),
  ];

  return (
    <div>
      <div role="group" aria-label="Filter projects" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
        {options.map((option) => {
          const active = filter === option.value;
          return (
            <button
              key={option.value}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(option.value)}
              className={cn(
                "inline-flex min-h-10 shrink-0 items-center gap-2 border px-4 text-sm font-medium transition-colors",
                active ? "border-ink bg-ink text-white" : "border-line text-ink-2 hover:border-ink",
              )}
            >
              {option.label}
              <span className={cn("text-xs tabular-nums", active ? "text-white/60" : "text-subtle")}>{option.count}</span>
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {visible.length} {visible.length === 1 ? "project" : "projects"}
      </p>

      {visible.length === 0 ? (
        <p className="mt-12 text-muted">No projects to show yet.</p>
      ) : (
        <ul className="mt-10 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((project, i) => (
            <li key={project.id}>
              <ProjectCard project={project} priority={i < 3} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
