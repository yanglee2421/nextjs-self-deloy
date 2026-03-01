import { db } from "@/db";
import * as schema from "@/db/schema";
import * as sql from "drizzle-orm";
import { cookies } from "next/headers";
import { ErrorService } from "../error";
import { JWTService } from "./jwt";
import { NavigateService } from "./navigate";

export class SessionDBService {
  create(userId: number, expiresAt: string) {
    return db
      .insert(schema.sessionTable)
      .values({ user_id: userId, expires_at: expiresAt })
      .returning();
  }
  delete(sessionId: string) {
    return db
      .delete(schema.sessionTable)
      .where(sql.eq(schema.sessionTable.id, sessionId))
      .returning();
  }
  update(sessionId: string, expiresAt: string) {
    return db
      .update(schema.sessionTable)
      .set({ expires_at: expiresAt })
      .where(sql.eq(schema.sessionTable.id, sessionId))
      .returning();
  }
  read(sessionId: string) {
    return db
      .select()
      .from(schema.sessionTable)
      .where(sql.eq(schema.sessionTable.id, sessionId))
      .limit(1);
  }

  clearExpired() {
    return db
      .delete(schema.sessionTable)
      .where(sql.lt(schema.sessionTable.expires_at, new Date().toISOString()))
      .returning();
  }

  isExpired(session: schema.Session) {
    return new Date(session.expires_at).getTime() < Date.now();
  }
  isStale(session: schema.Session, refreshTokenExpireTime: number) {
    const expireTime = new Date(session.expires_at).getTime();
    const timeNow = Date.now();
    const restTime = expireTime - timeNow;

    return this.isClamped(restTime, 0, refreshTokenExpireTime);
  }
  isClamped(value: number, min: number, max: number) {
    return Object.is(this.clamp(value, min, max), value);
  }
  clamp(value: number, min: number, max: number) {
    return Math.min(Math.max(value, min), max);
  }
}

export class SessionCookieService {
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
      throw NavigateService.navigateToLogin();
    }

    return sessionId;
  }
}

export class CookieSessionService {
  // 7 days
  #sessionExpireTime;
  #refreshTokenExpireTime;
  #cookieHelper: SessionCookieService;
  #dbHelper: SessionDBService;

  constructor(
    sessionExpireTime: number,
    refreshTokenExpireTime: number,
    dbHelper: SessionDBService,
    cookieHelper: SessionCookieService,
  ) {
    this.#sessionExpireTime = sessionExpireTime;
    this.#refreshTokenExpireTime = refreshTokenExpireTime;
    this.#dbHelper = dbHelper;
    this.#cookieHelper = cookieHelper;
  }

  // Main Handlers
  async openSession(userId: number) {
    const expiresAt = new Date(Date.now() + this.#sessionExpireTime);
    const [session] = await this.#dbHelper.create(
      userId,
      expiresAt.toISOString(),
    );

    if (!session) {
      throw NavigateService.navigateToLogin();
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
    const result = await this.#dbHelper.update(
      sessionId,
      expiresAt.toISOString(),
    );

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
      throw NavigateService.navigateToLogin();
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
      throw NavigateService.navigateToLogin();
    }

    // In RSC, we can not update session, so just return the session info
    if (isInRSC) return session;

    const [newSession] = await this.updateSession();

    if (!newSession) {
      throw NavigateService.navigateToLogin();
    }

    return newSession;
  }
}

export class JWTSessionService {
  #expiresIn: number;
  #dbHelper: SessionDBService;
  #JWTService: JWTService;

  constructor(
    expiresIn: number,
    dbHelper: SessionDBService,
    JWTService: JWTService,
  ) {
    this.#expiresIn = expiresIn;
    this.#dbHelper = dbHelper;
    this.#JWTService = JWTService;
  }

  async open(userId: number) {
    const expiresAt = new Date(Date.now() + this.#expiresIn);
    const sessions = await this.#dbHelper.create(
      userId,
      expiresAt.toISOString(),
    );
    const session = ErrorService.atOneOrThrow(sessions);
    const refreshToken = this.#JWTService.signRefreshJwt({
      userId,
      sessionId: session.id,
    });

    return refreshToken;
  }
  close(token: string) {
    const { sessionId } = this.#JWTService.verifyRefreshJwt(token);

    return this.#dbHelper.delete(sessionId);
  }
  async update(token: string) {
    const { sessionId } = this.#JWTService.verifyRefreshJwt(token);
    const expiresAt = new Date(Date.now() + this.#expiresIn);
    const sessions = await this.#dbHelper.update(
      sessionId,
      expiresAt.toISOString(),
    );
    const session = ErrorService.atOneOrThrow(sessions);

    return this.#JWTService.signRefreshJwt({
      userId: session.user_id,
      sessionId: session.id,
    });
  }
  async verify(token: string) {
    if (Math.random() < 0.01) {
      await this.#dbHelper.clearExpired();
    }

    const { sessionId } = this.#JWTService.verifyRefreshJwt(token);
    const sessions = await this.#dbHelper.read(sessionId);
    const session = ErrorService.atOneOrThrow(sessions);

    if (this.#dbHelper.isExpired(session)) {
      await this.#dbHelper.delete(sessionId);
      throw new Error("Session expired.");
    }

    return session;
  }
}

export {
  JWTSessionService as JWTSessions,
  SessionCookieService as SessionCookieHelper,
  SessionDBService as SessionDBHelper,
  CookieSessionService as SessionHelper,
};
