import { db } from "@/db";
import * as sql from "drizzle-orm";
import * as schema from "@/db/schema";
import { cookies } from "next/headers";
import { navigateHelper } from "./navigate";

class SessionDBHelper {
  async create(userId: number, expiresAt: Date) {
    const result = await db
      .insert(schema.sessionTable)
      .values({
        user_id: userId,
        expires_at: expiresAt.toISOString(),
      })
      .returning();

    return result;
  }
  async delete(sessionId: string) {
    const result = await db
      .delete(schema.sessionTable)
      .where(sql.eq(schema.sessionTable.id, sessionId))
      .returning();

    return result;
  }
  async update(sessionId: string, expiresAt: Date) {
    const result = await db
      .update(schema.sessionTable)
      .set({ expires_at: expiresAt.toISOString() })
      .where(sql.eq(schema.sessionTable.id, sessionId))
      .returning();

    return result;
  }
  async read(sessionId: string) {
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
  async isExpired(session: { expires_at: string }) {
    const expires_at = new Date(session.expires_at).getTime();

    return expires_at < Date.now();
  }
  async isStale(
    session: { expires_at: string },
    refreshTokenExpireTime: number,
  ) {
    const expires_at = new Date(session.expires_at).getTime();
    const timeNow = Date.now();
    const restTime = expires_at - timeNow;

    return Object.is(
      Math.min(Math.max(restTime, 0), refreshTokenExpireTime),
      restTime,
    );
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
  async clearExpired() {
    const result = await db
      .delete(schema.sessionTable)
      .where(sql.lt(schema.sessionTable.expires_at, new Date().toISOString()))
      .returning();

    return result;
  }
}

class SessionCookieHelper {
  #sessionCookieKey;

  constructor(sessionCookieKey: string) {
    this.#sessionCookieKey = sessionCookieKey;
  }

  async upsert(sessionId: string, expires: Date) {
    const cookieStore = await cookies();

    cookieStore.set(this.#sessionCookieKey, sessionId, {
      sameSite: "strict",
      expires,
    });
  }
  async delete() {
    const cookieStore = await cookies();
    cookieStore.delete(this.#sessionCookieKey);
  }
  async read() {
    const cookieStore = await cookies();
    const sessionId = cookieStore.get(this.#sessionCookieKey)?.value;

    if (!sessionId) {
      throw navigateHelper.navigateToLogin();
    }

    return sessionId;
  }
}

class SessionHelper {
  // 7 days
  #sessionExpireTime;
  #refreshTokenExpireTime;
  #cookieHelper: SessionCookieHelper;
  #dbHelper: SessionDBHelper;

  constructor(
    sessionExpireTime: number,
    refreshTokenExpireTime: number,
    dbHelper: SessionDBHelper,
    cookieHelper: SessionCookieHelper,
  ) {
    this.#sessionExpireTime = sessionExpireTime;
    this.#refreshTokenExpireTime = refreshTokenExpireTime;
    this.#dbHelper = dbHelper;
    this.#cookieHelper = cookieHelper;
  }

  // Main Handlers
  async openSession(userId: number) {
    const expiresAt = new Date(Date.now() + this.#sessionExpireTime);
    const [session] = await this.#dbHelper.create(userId, expiresAt);

    if (!session) {
      throw navigateHelper.navigateToLogin();
    }

    await this.#cookieHelper.upsert(session.id, expiresAt);
  }
  async closeSession(isInRSC = false) {
    const sessionId = await this.#cookieHelper.read();

    await this.#dbHelper.delete(sessionId);

    // In RSC, we can not delete cookie
    if (isInRSC) return;

    await this.#cookieHelper.delete();
  }
  async updateSession() {
    const expiresAt = new Date(Date.now() + this.#sessionExpireTime);
    const sessionId = await this.#cookieHelper.read();
    const result = await this.#dbHelper.update(sessionId, expiresAt);

    await this.#cookieHelper.upsert(sessionId, expiresAt);

    return result;
  }
  async verifySession(isInRSC = false) {
    /*
     * Randomly clear expired sessions with a low probability
     * to avoid performance issues
     */
    if (Math.random() < 0.01) {
      await this.#dbHelper.clearExpired();
    }

    const sessionId = await this.#cookieHelper.read();
    const [session] = await this.#dbHelper.read(sessionId);

    if (!session) {
      throw navigateHelper.navigateToLogin();
    }

    const isExpired = await this.#dbHelper.isExpired(session);
    const isStale = await this.#dbHelper.isStale(
      session,
      this.#refreshTokenExpireTime,
    );

    if (isStale) {
      return session;
    }

    if (isExpired) {
      await this.closeSession(isInRSC);
      throw navigateHelper.navigateToLogin();
    }

    // In RSC, we can not update session, so just return the session info
    if (isInRSC) return session;

    const [newSession] = await this.updateSession();

    if (!newSession) {
      throw navigateHelper.navigateToLogin();
    }

    return newSession;
  }
}

const sessionDBHelper = new SessionDBHelper();
const sessionCookieHelper = new SessionCookieHelper("sessionId");
export const sessionHelper = new SessionHelper(
  // 7 days
  1000 * 60 * 60 * 24 * 7,
  // 1 day
  1000 * 60 * 60 * 24,
  sessionDBHelper,
  sessionCookieHelper,
);
