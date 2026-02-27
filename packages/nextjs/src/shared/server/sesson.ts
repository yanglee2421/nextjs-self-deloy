import { db } from "@/db";
import * as sql from "drizzle-orm";
import * as schema from "@/db/schema";
import { cookies } from "next/headers";

export const verifySession = async (sessionId?: string) => {
  /*
   * Randomly clear expired sessions with a low probability
   * to avoid performance issues
   */
  const seed = Math.floor(Math.random() * 100);

  if (seed < 1) {
    await clearExpiredSessions();
  }

  if (!sessionId) {
    throw new Error("Session ID is required");
  }

  const [session] = await db
    .select()
    .from(schema.sessionTable)
    .where(sql.eq(schema.sessionTable.id, sessionId))
    .limit(1);

  if (!session) {
    throw new Error("Session not found");
  }

  const expires_at = new Date(session.expires_at).getTime();
  const timeNow = Date.now();
  const restTime = expires_at - timeNow;

  if (restTime <= 0) {
    await db
      .delete(schema.sessionTable)
      .where(sql.eq(schema.sessionTable.id, sessionId));

    throw new Error("Session expired");
  }

  if (restTime <= 24 * 60 * 60 * 1000) {
    const cookieStore = await cookies();
    const [session] = await refreshSession(sessionId);

    cookieStore.set("sessionId", sessionId, {
      sameSite: "strict",
      expires: new Date(session.expires_at),
    });
  }

  return session;
};

export const createSession = async (userId: number) => {
  // Session valid for 7 days
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

  const result = await db
    .insert(schema.sessionTable)
    .values({
      user_id: userId,
      expires_at: expiresAt.toISOString(),
    })
    .returning();

  return result;
};

export const deleteSession = async (sessionId: string) => {
  const result = await db
    .delete(schema.sessionTable)
    .where(sql.eq(schema.sessionTable.id, sessionId))
    .returning();

  return result;
};

export const deleteSessionsByUserId = async (userId: number) => {
  const result = await db
    .delete(schema.sessionTable)
    .where(sql.eq(schema.sessionTable.user_id, userId))
    .returning();

  return result;
};

export const refreshSession = async (sessionId: string) => {
  const newExpiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

  const result = await db
    .update(schema.sessionTable)
    .set({ expires_at: newExpiresAt.toISOString() })
    .where(sql.eq(schema.sessionTable.id, sessionId))
    .returning();

  return result;
};

export const clearExpiredSessions = async () => {
  const result = await db
    .delete(schema.sessionTable)
    .where(sql.lt(schema.sessionTable.expires_at, new Date().toISOString()))
    .returning();

  return result;
};

export const getSessionIdFromCookie = async () => {
  const cookieStore = await cookies();
  const sessionId = cookieStore.get("sessionId")?.value;
  return sessionId;
};

export const verifySessionFromCookie = async () => {
  const sessionId = await getSessionIdFromCookie();
  const result = await verifySession(sessionId);

  return result;
};
