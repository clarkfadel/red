import "server-only";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { readSession } from "@/lib/session";

export type Admin = {
  id: string;
  name: string;
  email: string;
};

/** The signed-in admin, or null. Checks the session against the database every time. */
export async function getAdmin(): Promise<Admin | null> {
  const session = await readSession();
  if (!session) return null;
  const user = await db.adminUser.findUnique({
    where: { id: session.uid },
    select: { id: true, name: true, email: true, sessionVersion: true },
  });
  if (!user || user.sessionVersion !== session.v) return null;
  return { id: user.id, name: user.name, email: user.email };
}

/** Use at the top of every admin page and server action. */
export async function requireAdmin(): Promise<Admin> {
  const admin = await getAdmin();
  if (!admin) redirect("/admin/login");
  return admin;
}
