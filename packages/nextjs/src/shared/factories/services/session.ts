import type { DB } from "@/db";
import * as schema from "@/db/schema";
import type { JWT } from "@/shared/factories/services/jwt";
import { atFirstOrThrow } from "@/shared/functions/array";
import { isClamped } from "@/shared/functions/math";
import * as sql from "drizzle-orm";
import { HTTPException } from "hono/http-exception";
import { cookies } from "next/headers";
import { NavigateService } from "./navigate";

const isExpired = (session: schema.Session) => {
  return new Date(session.expires_at).getTime() < Date.now();
};

const isStale = (session: schema.Session, stableTime: number) => {
  const expireTime = new Date(session.expires_at).getTime();
  const timeNow = Date.now();
  const restTime = expireTime - timeNow;

  return isClamped(restTime, 0, stableTime);
};

export class SessionService {
  private db: DB;
  private cookieKey: string;
  private jwt: JWT;
  // 7 days
  private expiresIn = 1000 * 60 * 60 * 24 * 7;
  // 1 day
  private stableIn = 1000 * 60 * 60 * 24;

  constructor(db: DB, cookieKey: string, jwt: JWT) {
    this.db = db;
    this.cookieKey = cookieKey;
    this.jwt = jwt;
  }

  dbCreate(userId: number, expiresAt: string) {
    return this.db
      .insert(schema.sessionTable)
      .values({ user_id: userId, expires_at: expiresAt })
      .returning();
  }
  dbDelete(sessionId: string) {
    return this.db
      .delete(schema.sessionTable)
      .where(sql.eq(schema.sessionTable.id, sessionId))
      .returning();
  }
  dbUpdate(sessionId: string, expiresAt: string) {
    return this.db
      .update(schema.sessionTable)
      .set({ expires_at: expiresAt })
      .where(sql.eq(schema.sessionTable.id, sessionId))
      .returning();
  }
  dbRead(sessionId: string) {
    return this.db
      .select()
      .from(schema.sessionTable)
      .where(sql.eq(schema.sessionTable.id, sessionId))
      .limit(1);
  }
  dbClearExpired() {
    return this.db
      .delete(schema.sessionTable)
      .where(sql.lt(schema.sessionTable.expires_at, new Date().toISOString()))
      .returning();
  }

  async cookieUpsert(sessionId: string, expires: Date) {
    const cookieStore = await cookies();

    cookieStore.set(this.cookieKey, sessionId, {
      sameSite: "strict",
      expires,
    });
  }
  async cookieDelete() {
    const cookieStore = await cookies();
    cookieStore.delete(this.cookieKey);
  }
  async cookieRead() {
    const cookieStore = await cookies();
    const sessionId = cookieStore.get(this.cookieKey)?.value;

    if (!sessionId) {
      throw NavigateService.navigateToLogin();
    }

    return sessionId;
  }

  // Cookie Main Handlers
  async cookieOpenSession(userId: number) {
    const expiresAt = new Date(Date.now() + this.expiresIn);
    const sessions = await this.dbCreate(userId, expiresAt.toISOString());
    const session = atFirstOrThrow(sessions);

    await this.cookieUpsert(session.id, expiresAt);
  }
  async cookieCloseSession(isInRSC = false) {
    const sessionId = await this.cookieRead();

    await this.dbDelete(sessionId);

    // In RSC, we can not delete cookie
    if (isInRSC) return;

    await this.cookieDelete();
  }
  async cookieUpdateSession() {
    const expiresAt = new Date(Date.now() + this.expiresIn);
    const sessionId = await this.cookieRead();
    const result = await this.dbUpdate(sessionId, expiresAt.toISOString());

    await this.cookieUpsert(sessionId, expiresAt);

    return result;
  }
  async cookieVerifySession(isInRSC = false) {
    /*
     * Randomly clear expired sessions with a low probability
     * to avoid performance issues
     */
    if (Math.random() < 0.01) {
      await this.dbClearExpired();
    }

    const sessionId = await this.cookieRead();
    const sessions = await this.dbRead(sessionId);
    const session = atFirstOrThrow(sessions, NavigateService.navigateToLogin);

    const expired = isExpired(session);
    const stale = isStale(session, this.stableIn);

    if (expired) {
      await this.cookieCloseSession(isInRSC);
      throw NavigateService.navigateToLogin();
    }

    if (!stale) {
      return session;
    }

    // In RSC, we can not update session, so just return the session info
    if (isInRSC) return session;

    const newSessions = await this.cookieUpdateSession();
    const newSession = atFirstOrThrow(newSessions, NavigateService.navigateToLogin);

    return newSession;
  }

  async jwtOpenSession(userId: number) {
    const expiresAt = new Date(Date.now() + this.expiresIn);
    const sessions = await this.dbCreate(userId, expiresAt.toISOString());
    const session = atFirstOrThrow(sessions);
    const refreshToken = await this.jwt.signRefreshToken({
      userId,
      sessionId: session.id,
    });

    return { refreshToken, session };
  }
  async jwtCloseSession(token: string) {
    const { sessionId } = await this.jwt.verifyRefreshToken(token);

    return this.dbDelete(sessionId);
  }
  async jwtUpdateSession(token: string) {
    const { sessionId } = await this.jwt.verifyRefreshToken(token);
    const expiresAt = new Date(Date.now() + this.expiresIn);
    const sessions = await this.dbUpdate(sessionId, expiresAt.toISOString());
    const session = atFirstOrThrow(sessions);

    return this.jwt.signRefreshToken({
      userId: session.user_id,
      sessionId: session.id,
    });
  }
  async jwtVerifySession(token: string) {
    if (Math.random() < 0.01) {
      await this.dbClearExpired();
    }

    const { sessionId } = await this.jwt.verifyRefreshToken(token);
    const sessions = await this.dbRead(sessionId);
    const session = atFirstOrThrow(sessions, () => new HTTPException(401));

    if (isExpired(session)) {
      await this.dbDelete(sessionId);
      throw new HTTPException(401);
    }

    return session;
  }
}
