import type { Metadata } from "next";
import { CtaBand } from "@/components/site/CtaBand";
import { PageHeader } from "@/components/site/PageHeader";
import { ProjectGrid } from "@/components/site/ProjectGrid";
import { getPublishedProjects } from "@/lib/data";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Project experience of RED leadership: Burj Khalifa, KL-118, Qatar National Library, World Trade Centre Doha, NEOM and more.",
  alternates: { canonical: "/projects" },
};

export default async function ProjectsPage() {
  const projects = await getPublishedProjects();

  return (
    <>
      <PageHeader eyebrow="Project experience" title="Landmark architecture and complex envelopes.">
        Design and engineering case studies, contractor-side technical support and consultancy assignments across
        the Middle East, Asia and Europe.
      </PageHeader>

      <section className="shell py-12 sm:py-16">
        <p className="mb-10 max-w-3xl border-l-2 border-red bg-paper-2 px-4 py-3 text-sm leading-relaxed text-muted">
          Selected prior professional experience of RED leadership; these are not projects commissioned directly to
          RED.
        </p>
        <ProjectGrid projects={projects} />
      </section>

      <CtaBand />
    </>
  );
}
