import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft, ArrowRight } from "@/components/icons";
import { CtaBand } from "@/components/site/CtaBand";
import { Gallery } from "@/components/site/Gallery";
import { CATEGORY_LABELS } from "@/lib/categories";
import { getProjectBySlug, getProjectNeighbours, getProjectSlugs } from "@/lib/data";

const PLACEHOLDER = "__placeholder__";

// The page checks the project before rendering so unknown links get a real 404 status.
// Known projects are still prerendered; this only lets new or unknown ones block while they render.
export const instant = false;

export async function generateStaticParams() {
  const rows = await getProjectSlugs();
  // Cache Components needs at least one param at build time, even on an empty database.
  if (rows.length === 0) return [{ slug: PLACEHOLDER }];
  return rows.map((row) => ({ slug: row.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = slug === PLACEHOLDER ? null : await getProjectBySlug(slug);
  if (!project) return { title: "Project not found" };
  const cover = project.images[0];
  return {
    title: project.title,
    description: project.summary || `${project.title}, ${project.location}: ${project.scope}.`,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: cover ? { images: [{ url: cover.src, width: cover.width, height: cover.height, alt: cover.alt }] } : undefined,
  };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  // Checked before any Suspense boundary so an unknown project gets a real 404 status.
  // Every published project is prerendered; ones added later render once on demand and are then cached.
  const { slug } = await params;
  if (slug === PLACEHOLDER || !(await getProjectBySlug(slug))) notFound();

  return (
    <>
      <Suspense fallback={<ProjectSkeleton />}>
        <ProjectDetail slug={slug} />
      </Suspense>
      <CtaBand />
    </>
  );
}

async function ProjectDetail({ slug }: { slug: string }) {
  const project = await getProjectBySlug(slug);
  if (!project) notFound();
  const neighbours = await getProjectNeighbours(slug);

  const [cover, ...rest] = project.images;
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

  return (
    <article>
      <header className="border-b border-line">
        <div className="shell pt-10 pb-12 sm:pt-14 sm:pb-16">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-subtle">
              <li>
                <Link href="/projects" className="hover:text-red">
                  Projects
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li>{CATEGORY_LABELS[project.category]}</li>
            </ol>
          </nav>
          <h1 className="display-title mt-6 max-w-5xl animate-fade-up">{project.title}</h1>
          <dl className="mt-10 grid gap-6 border-t border-line pt-6 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <dt className="eyebrow">Location</dt>
              <dd className="mt-2 font-medium">{project.location}</dd>
            </div>
            <div>
              <dt className="eyebrow">Type</dt>
              <dd className="mt-2 font-medium">{CATEGORY_LABELS[project.category]}</dd>
            </div>
            {project.role && (
              <div>
                <dt className="eyebrow">Role</dt>
                <dd className="mt-2 font-medium">{project.role}</dd>
              </div>
            )}
            <div>
              <dt className="eyebrow">Scope</dt>
              <dd className="mt-2 font-medium">{project.scope}</dd>
            </div>
          </dl>
        </div>
      </header>

      {cover && (
        <div className="shell pt-10 sm:pt-14">
          <figure>
            <div className="relative overflow-hidden border-l-[6px] border-red bg-paper-2">
              <Image
                src={cover.src}
                alt={cover.alt || project.title}
                width={cover.width}
                height={cover.height}
                priority
                sizes="(min-width: 1216px) 1136px, 100vw"
                className="max-h-[38rem] w-full object-cover"
              />
            </div>
            {cover.caption && <figcaption className="mt-3 text-sm text-muted">{cover.caption}</figcaption>}
          </figure>
        </div>
      )}

      <div className="shell grid gap-12 py-14 sm:py-20 lg:grid-cols-12">
        <div className="lg:col-span-4">
          {project.summary && <p className="text-xl leading-relaxed font-medium text-ink-2">{project.summary}</p>}
          <p className="mt-6 border-l-2 border-red pl-4 text-sm leading-relaxed text-subtle">
            Prior professional experience of RED leadership; not a project commissioned directly to RED.
          </p>
        </div>
        <div className="space-y-14 lg:col-span-7 lg:col-start-6">
          {project.challenge && (
            <section>
              <h2 className="eyebrow">The challenge</h2>
              <p className="mt-4 text-[1.08rem] leading-relaxed text-ink-2">{project.challenge}</p>
            </section>
          )}
          {project.solutions.length > 0 && (
            <section>
              <h2 className="eyebrow">Contribution to the solution</h2>
              <ol className="mt-5 divide-y divide-line border-y border-line">
                {project.solutions.map((item, i) => (
                  <li key={i} className="flex gap-5 py-4">
                    <span className="inline-flex size-7 shrink-0 items-center justify-center bg-ink text-xs font-bold text-white">
                      {letters[i] ?? i + 1}
                    </span>
                    <p className="leading-relaxed text-ink-2">{item}</p>
                  </li>
                ))}
              </ol>
            </section>
          )}
          {!project.challenge && project.solutions.length === 0 && !project.summary && (
            <p className="text-muted">{project.scope}.</p>
          )}
        </div>
      </div>

      {rest.length > 0 && (
        <section className="border-t border-line bg-paper-2">
          <div className="shell py-14 sm:py-20">
            <h2 className="eyebrow">Drawings and photographs</h2>
            <div className="mt-8">
              <Gallery images={rest} fit="contain" />
            </div>
          </div>
        </section>
      )}

      {neighbours.previous && neighbours.next && (
        <nav aria-label="More projects" className="border-t border-line">
          <div className="shell grid sm:grid-cols-2">
            <Link
              href={`/projects/${neighbours.previous.slug}`}
              className="group flex flex-col gap-2 border-b border-line py-8 sm:border-r sm:border-b-0 sm:pr-8"
            >
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-subtle uppercase">
                <ArrowLeft size={14} /> Previous project
              </span>
              <span className="text-lg font-bold tracking-tight group-hover:text-red">{neighbours.previous.title}</span>
            </Link>
            <Link
              href={`/projects/${neighbours.next.slug}`}
              className="group flex flex-col items-end gap-2 py-8 text-right sm:pl-8"
            >
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-subtle uppercase">
                Next project <ArrowRight size={14} />
              </span>
              <span className="text-lg font-bold tracking-tight group-hover:text-red">{neighbours.next.title}</span>
            </Link>
          </div>
        </nav>
      )}
    </article>
  );
}

function ProjectSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading project" className="shell animate-pulse pt-14 pb-20">
      <div className="h-4 w-40 bg-paper-2" />
      <div className="mt-6 h-14 w-3/4 max-w-3xl bg-paper-2" />
      <div className="mt-10 grid gap-6 sm:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="h-12 bg-paper-2" />
        ))}
      </div>
      <div className="mt-12 aspect-[16/8] w-full bg-paper-2" />
    </div>
  );
}
