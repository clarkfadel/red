import "server-only";
import { io } from "next/cache";
import { cookies } from "next/headers";
import { sealData, unsealData } from "iron-session";

export const SESSION_COOKIE = "red_admin";
const SESSION_TTL = 60 * 60 * 24 * 7; // 7 days

export type SessionData = {
  uid: string;
  v: number;
};

function password() {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error("SESSION_SECRET must be set to at least 32 characters.");
  }
  return secret;
}

export async function readSession(): Promise<SessionData | null> {
  const raw = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!raw) return null;
  // unsealData checks the expiry against the current time; io() keeps that read at request time.
  await io();
  try {
    const data = await unsealData<Partial<SessionData>>(raw, { password: password(), ttl: SESSION_TTL });
    if (typeof data.uid !== "string" || typeof data.v !== "number") return null;
    return { uid: data.uid, v: data.v };
  } catch {
    return null;
  }
}

export async function writeSession(data: SessionData) {
  const sealed = await sealData(data, { password: password(), ttl: SESSION_TTL });
  (await cookies()).set(SESSION_COOKIE, sealed, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_TTL,
  });
}

export async function clearSession() {
  (await cookies()).delete(SESSION_COOKIE);
}
