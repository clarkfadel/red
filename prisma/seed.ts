import "dotenv/config";
import bcrypt from "bcryptjs";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client";
import { seedProjects, seedPublications, seedSettings } from "../lib/seed-data";

const connectionString = process.env.DATABASE_URL;
if (!connectionString) throw new Error("DATABASE_URL is not set.");
const db = new PrismaClient({ adapter: new PrismaPg({ connectionString }) });

async function seedAdmin() {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  const name = process.env.ADMIN_NAME?.trim() || "Administrator";
  if (!email || !password) {
    console.warn("ADMIN_EMAIL / ADMIN_PASSWORD not set: no admin account created.");
    return;
  }
  if (password.length < 10) throw new Error("ADMIN_PASSWORD must be at least 10 characters.");
  const existing = await db.adminUser.findUnique({ where: { email } });
  if (existing) {
    console.log(`Admin ${email} already exists (password left unchanged).`);
    return;
  }
  await db.adminUser.create({ data: { email, name, passwordHash: await bcrypt.hash(password, 12) } });
  console.log(`Created admin ${email}.`);
}

async function seedContent() {
  // Content is only seeded into an empty database so edits made in /admin are never overwritten.
  if ((await db.project.count()) === 0) {
    for (const [index, p] of seedProjects.entries()) {
      await db.project.create({
        data: {
          slug: p.slug,
          title: p.title,
          location: p.location,
          category: p.category,
          scope: p.scope,
          role: p.role ?? null,
          summary: p.summary ?? null,
          challenge: p.challenge ?? null,
          solutions: p.solutions ?? [],
          featured: p.featured ?? false,
          sortOrder: (index + 1) * 10,
          images: {
            create: p.images.map((img, i) => ({
              src: `/images/projects/${img.file}.jpg`,
              alt: img.caption ? `${p.title}: ${img.caption}` : p.title,
              caption: img.caption ?? null,
              width: img.width,
              height: img.height,
              sortOrder: i,
            })),
          },
        },
      });
    }
    console.log(`Seeded ${seedProjects.length} projects.`);
  } else {
    console.log("Projects already present: skipped.");
  }

  if ((await db.publication.count()) === 0) {
    await db.publication.createMany({ data: seedPublications });
    console.log(`Seeded ${seedPublications.length} publications.`);
  } else {
    console.log("Publications already present: skipped.");
  }

  await db.siteSettings.upsert({ where: { id: 1 }, update: {}, create: { id: 1, ...seedSettings } });
}

seedAdmin()
  .then(seedContent)
  .then(() => db.$disconnect())
  .catch(async (error) => {
    console.error(error);
    await db.$disconnect();
    process.exit(1);
  });
