import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import { CATEGORY_LABELS } from "@/lib/categories";
import type { ProjectCard as ProjectCardData } from "@/lib/data";

export function ProjectCard({ project, priority = false }: { project: ProjectCardData; priority?: boolean }) {
  const cover = project.images[0];
  return (
    <Link href={`/projects/${project.slug}`} className="group block focus-visible:outline-offset-4">
      <div className="relative aspect-[4/3] overflow-hidden bg-paper-2">
        {cover ? (
          <Image
            src={cover.src}
            alt={cover.alt || project.title}
            fill
            priority={priority}
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-subtle">No image yet</div>
        )}
        <span className="absolute inset-y-0 left-0 w-1 origin-bottom scale-y-0 bg-red transition-transform duration-500 group-hover:scale-y-100" />
      </div>
      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <p className="text-[0.7rem] font-semibold tracking-[0.14em] text-subtle uppercase">
            {CATEGORY_LABELS[project.category]} · {project.location}
          </p>
          <h3 className="mt-1.5 text-lg leading-snug font-bold tracking-tight text-ink transition-colors group-hover:text-red">
            {project.title}
          </h3>
          <p className="mt-1 text-[0.95rem] leading-relaxed text-muted">{project.scope}</p>
        </div>
        <ArrowUpRight className="mt-6 shrink-0 text-subtle transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-red" />
      </div>
    </Link>
  );
}
