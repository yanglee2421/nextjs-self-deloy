import { db } from "@/db";
import * as sql from "drizzle-orm";
import * as schema from "@/db/schema";
import { cookies } from "next/headers";
import { navigateHelper } from "./navigate";
import { NotFoundError } from "../error";
import { JWTHelper, jwtHelper } from "./jwt";

class SessionDBHelper {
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

  atOneOrThrow<TElement>(elements: TElement[]): TElement {
    const [element] = elements;

    if (!element) {
      throw new NotFoundError("Element not found.");
    }

    return element;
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
    const [session] = await this.#dbHelper.create(
      userId,
      expiresAt.toISOString(),
    );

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

class JWTSessions {
  #expiresIn: number;
  #dbHelper: SessionDBHelper;
  #jwtHelper: JWTHelper;

  constructor(
    expiresIn: number,
    dbHelper: SessionDBHelper,
    jwtHelper: JWTHelper,
  ) {
    this.#expiresIn = expiresIn;
    this.#dbHelper = dbHelper;
    this.#jwtHelper = jwtHelper;
  }

  async open(userId: number) {
    const expiresAt = new Date(Date.now() + this.#expiresIn);
    const sessions = await this.#dbHelper.create(
      userId,
      expiresAt.toISOString(),
    );
    const session = this.#dbHelper.atOneOrThrow(sessions);
    const refreshToken = this.#jwtHelper.signRefreshJwt({
      userId,
      sessionId: session.id,
    });

    return refreshToken;
  }
  close(token: string) {
    const { sessionId } = this.#jwtHelper.verifyRefreshJwt(token);

    return this.#dbHelper.delete(sessionId);
  }
  async update(token: string) {
    const { sessionId } = this.#jwtHelper.verifyRefreshJwt(token);
    const expiresAt = new Date(Date.now() + this.#expiresIn);
    const sessions = await this.#dbHelper.update(
      sessionId,
      expiresAt.toISOString(),
    );
    const session = this.#dbHelper.atOneOrThrow(sessions);

    return this.#jwtHelper.signRefreshJwt({
      userId: session.user_id,
      sessionId: session.id,
    });
  }
  async verify(token: string) {
    if (Math.random() < 0.01) {
      await this.#dbHelper.clearExpired();
    }

    const { sessionId } = this.#jwtHelper.verifyRefreshJwt(token);
    const sessions = await this.#dbHelper.read(sessionId);
    const session = this.#dbHelper.atOneOrThrow(sessions);

    if (this.#dbHelper.isExpired(session)) {
      await this.#dbHelper.delete(sessionId);
      throw new Error("Session expired.");
    }

    return session;
  }
}

const SESSION_EXPIRE_TIME = 1000 * 60 * 60 * 24 * 7;
const SESSION_STABLE_TIME = 1000 * 60 * 60 * 24;
const sessionDBHelper = new SessionDBHelper();
const sessionCookieHelper = new SessionCookieHelper("sessionId");
export const sessionHelper = new SessionHelper(
  // 7 days
  SESSION_EXPIRE_TIME,
  // 1 day
  SESSION_STABLE_TIME,
  sessionDBHelper,
  sessionCookieHelper,
);
export const jwtSessions = new JWTSessions(
  SESSION_EXPIRE_TIME,
  sessionDBHelper,
  jwtHelper,
);
