import { db } from "@/db";
import * as sql from "drizzle-orm";
import * as schema from "@/db/schema";
import { cookies } from "next/headers";

class SessionHelper {
  // 7 days
  #sessionExpireTime;
  #sessionCookieKey;
  #refreshTokenExpireTime;

  constructor(
    sessionExpireTime: number,
    sessionCookieKey: string,
    refreshTokenExpireTime: number,
  ) {
    this.#sessionExpireTime = sessionExpireTime;
    this.#sessionCookieKey = sessionCookieKey;
    this.#refreshTokenExpireTime = refreshTokenExpireTime;
  }

  // Basic Database Operations
  async createDBRecord(userId: number, expiresAt: Date) {
    const result = await db
      .insert(schema.sessionTable)
      .values({
        user_id: userId,
        expires_at: expiresAt.toISOString(),
      })
      .returning();

    return result;
  }
  async deleteDBRecord(sessionId: string) {
    const result = await db
      .delete(schema.sessionTable)
      .where(sql.eq(schema.sessionTable.id, sessionId))
      .returning();

    return result;
  }
  async updateDBRecord(sessionId: string, expiresAt: Date) {
    const result = await db
      .update(schema.sessionTable)
      .set({ expires_at: expiresAt.toISOString() })
      .where(sql.eq(schema.sessionTable.id, sessionId))
      .returning();

    return result;
  }
  async getDBRecordById(sessionId: string) {
    const result = await db
      .select({
        id: schema.sessionTable.id,
        expires_at: schema.sessionTable.expires_at,
      })
      .from(schema.sessionTable)
      .where(sql.eq(schema.sessionTable.id, sessionId))
      .limit(1);

    return result;
  }

  // Basic Cookie Operations
  async createCookie(sessionId: string) {
    const cookieStore = await cookies();
    const expires = new Date(Date.now() + this.#sessionExpireTime);

    cookieStore.set(this.#sessionCookieKey, sessionId, {
      sameSite: "strict",
      expires,
    });

    return expires;
  }
  async deleteCookie() {
    const cookieStore = await cookies();
    cookieStore.delete("sessionId");
  }
  async updateCookie(sessionId: string, expires: Date) {
    const cookieStore = await cookies();
    cookieStore.set(this.#sessionCookieKey, sessionId, {
      sameSite: "strict",
      expires,
    });
  }
  async readCookie() {
    const cookieStore = await cookies();
    const sessionId = cookieStore.get(this.#sessionCookieKey)?.value;

    return sessionId;
  }

  // Main Handlers
  async openSession(userId: number) {
    const expiresAt = new Date(Date.now() + this.#sessionExpireTime);
    const [session] = await this.createDBRecord(userId, expiresAt);

    if (!session) {
      throw new Error("Failed to create session");
    }

    await this.createCookie(session.id);

    return session;
  }
  async closeSession() {
    const sessionId = await this.getSessionIdFromCookie();
    const result = await this.deleteDBRecord(sessionId);

    await this.deleteCookie();

    return result;
  }
  async updateSession() {
    const sessionId = await this.getSessionIdFromCookie();
    const expiresAt = new Date(Date.now() + this.#sessionExpireTime);
    const result = await this.updateDBRecord(sessionId, expiresAt);

    await this.updateCookie(sessionId, expiresAt);

    return result;
  }
  async verifySession() {
    /*
     * Randomly clear expired sessions with a low probability
     * to avoid performance issues
     */
    if (Math.random() < 0.01) {
      await this.clearExpiredDBRecords();
    }

    const sessionId = await this.getSessionIdFromCookie();
    const [session] = await this.getDBRecordById(sessionId);

    if (!session) {
      throw new Error("Session not found");
    }

    const expires_at = new Date(session.expires_at).getTime();
    const timeNow = Date.now();
    const restTime = expires_at - timeNow;

    if (restTime > this.#refreshTokenExpireTime) {
      return session;
    }

    if (restTime <= 0) {
      await this.closeSession();
      throw new Error("Session expired");
    }

    const result = await this.updateSession();

    return result;
  }

  // Utils Logic
  async getSessionIdFromCookie() {
    const cookieStore = await cookies();
    const sessionId = cookieStore.get("sessionId")?.value;

    if (!sessionId) {
      throw new Error("Session ID not found in cookie");
    }

    return sessionId;
  }
  async clearExpiredDBRecords() {
    const result = await db
      .delete(schema.sessionTable)
      .where(sql.lt(schema.sessionTable.expires_at, new Date().toISOString()))
      .returning();

    return result;
  }

  // Redundancy function to delete all sessions of a user,
  // used when user logs out from all devices or changes password
  async deleteDBRecordsByUserId(userId: number) {
    const result = await db
      .delete(schema.sessionTable)
      .where(sql.eq(schema.sessionTable.user_id, userId))
      .returning();

    return result;
  }
}

export const sessionHelper = new SessionHelper(
  // 7 days
  1000 * 60 * 60 * 24 * 7,
  "sessionId",
  // 1 day
  1000 * 60 * 60 * 24,
);
