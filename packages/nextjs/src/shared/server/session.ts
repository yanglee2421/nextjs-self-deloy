import { type DB } from "@/db";
import * as schema from "@/db/schema";
import * as sql from "drizzle-orm";
import { cookies } from "next/headers";
import { ErrorService, HttpError } from "../error";
import { isClamped } from "../math";
import { JWTService } from "./jwt";
import { NavigateService } from "./navigate";

export class SessionDBService {
  #db: DB;

  constructor(db: DB) {
    this.#db = db;
  }

  create(userId: number, expiresAt: string) {
    return this.#db
      .insert(schema.sessionTable)
      .values({ user_id: userId, expires_at: expiresAt })
      .returning();
  }
  delete(sessionId: string) {
    return this.#db
      .delete(schema.sessionTable)
      .where(sql.eq(schema.sessionTable.id, sessionId))
      .returning();
  }
  update(sessionId: string, expiresAt: string) {
    return this.#db
      .update(schema.sessionTable)
      .set({ expires_at: expiresAt })
      .where(sql.eq(schema.sessionTable.id, sessionId))
      .returning();
  }
  read(sessionId: string) {
    return this.#db
      .select()
      .from(schema.sessionTable)
      .where(sql.eq(schema.sessionTable.id, sessionId))
      .limit(1);
  }

  clearExpired() {
    return this.#db
      .delete(schema.sessionTable)
      .where(sql.lt(schema.sessionTable.expires_at, new Date().toISOString()))
      .returning();
  }

  static isExpired(session: schema.Session) {
    return new Date(session.expires_at).getTime() < Date.now();
  }
  static isStale(session: schema.Session, stableTime: number) {
    const expireTime = new Date(session.expires_at).getTime();
    const timeNow = Date.now();
    const restTime = expireTime - timeNow;

    return isClamped(restTime, 0, stableTime);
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
  #sessionExpireTime;
  #sessionStableTime;
  #cookieHelper: SessionCookieService;
  #dbHelper: SessionDBService;

  constructor(
    sessionExpireTime: number,
    sessionStableTime: number,
    dbHelper: SessionDBService,
    cookieHelper: SessionCookieService,
  ) {
    this.#sessionExpireTime = sessionExpireTime;
    this.#sessionStableTime = sessionStableTime;
    this.#dbHelper = dbHelper;
    this.#cookieHelper = cookieHelper;
  }

  // Main Handlers
  async openSession(userId: number) {
    const expiresAt = new Date(Date.now() + this.#sessionExpireTime);
    const sessions = await this.#dbHelper.create(
      userId,
      expiresAt.toISOString(),
    );
    const session = ErrorService.atOneOrThrow(sessions);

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
    const sessions = await this.#dbHelper.read(sessionId);
    const session = ErrorService.atOneOrThrow(
      sessions,
      NavigateService.navigateToLogin,
    );

    const isExpired = SessionDBService.isExpired(session);
    const isStale = SessionDBService.isStale(session, this.#sessionStableTime);

    if (isExpired) {
      await this.closeSession(isInRSC);
      throw NavigateService.navigateToLogin();
    }

    if (!isStale) {
      return session;
    }

    // In RSC, we can not update session, so just return the session info
    if (isInRSC) return session;

    const newSessions = await this.updateSession();
    const newSession = ErrorService.atOneOrThrow(
      newSessions,
      NavigateService.navigateToLogin,
    );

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
    const session = ErrorService.atOneOrThrow(
      sessions,
      () => new HttpError("SESSION_EXPIRED", 401),
    );

    if (SessionDBService.isExpired(session)) {
      await this.#dbHelper.delete(sessionId);
      throw new HttpError("SESSION_EXPIRED", 401);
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
