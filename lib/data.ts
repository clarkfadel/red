import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { db } from "@/lib/db";
import { seedSettings } from "@/lib/seed-data";

// Public, cached reads. Admin actions call updateTag() with these tags after every change.
export const TAGS = {
  projects: "projects",
  publications: "publications",
  settings: "settings",
} as const;

const projectCard = {
  id: true,
  slug: true,
  title: true,
  location: true,
  category: true,
  scope: true,
  featured: true,
  images: {
    orderBy: { sortOrder: "asc" as const },
    take: 1,
    select: { src: true, alt: true, width: true, height: true },
  },
};

export async function getPublishedProjects() {
  "use cache";
  cacheLife("hours");
  cacheTag(TAGS.projects);
  return db.project.findMany({
    where: { published: true },
    orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    select: projectCard,
  });
}

export type ProjectCard = Awaited<ReturnType<typeof getPublishedProjects>>[number];

export async function getFeaturedProjects() {
  "use cache";
  cacheLife("hours");
  cacheTag(TAGS.projects);
  return db.project.findMany({
    where: { published: true, featured: true },
    orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    take: 6,
    select: projectCard,
  });
}

export async function getProjectBySlug(slug: string) {
  "use cache";
  cacheLife("hours");
  cacheTag(TAGS.projects);
  return db.project.findFirst({
    where: { slug, published: true },
    include: { images: { orderBy: { sortOrder: "asc" } } },
  });
}

/** Previous and next published projects, for the links at the bottom of a project page. */
export async function getProjectNeighbours(slug: string) {
  "use cache";
  cacheLife("hours");
  cacheTag(TAGS.projects);
  const all = await db.project.findMany({
    where: { published: true },
    orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    select: { slug: true, title: true },
  });
  const index = all.findIndex((p) => p.slug === slug);
  if (index === -1 || all.length < 2) return { previous: null, next: null };
  return {
    previous: all[(index - 1 + all.length) % all.length]!,
    next: all[(index + 1) % all.length]!,
  };
}

export async function getProjectSlugs() {
  "use cache";
  cacheLife("hours");
  cacheTag(TAGS.projects);
  const rows = await db.project.findMany({ where: { published: true }, select: { slug: true, updatedAt: true } });
  return rows;
}

export async function getPublications() {
  "use cache";
  cacheLife("hours");
  cacheTag(TAGS.publications);
  return db.publication.findMany({
    where: { published: true },
    orderBy: [{ year: "desc" }, { createdAt: "asc" }],
    select: { id: true, title: true, year: true, outlet: true, url: true },
  });
}

export type SiteSettings = {
  email: string;
  phone: string;
  location: string;
  linkedinUrl: string;
  projectsEmail: string;
};

export async function getSiteSettings(): Promise<SiteSettings> {
  "use cache";
  cacheLife("hours");
  cacheTag(TAGS.settings);
  const row = await db.siteSettings.findUnique({ where: { id: 1 } });
  const source = row ?? seedSettings;
  return {
    email: source.email,
    phone: source.phone,
    location: source.location,
    linkedinUrl: source.linkedinUrl,
    projectsEmail: source.projectsEmail,
  };
}
