import { type DB } from "@/db";
import * as schema from "@/db/schema";
import * as sql from "drizzle-orm";
import { ErrorService, HttpError } from "../error";
import { isClamped } from "../math";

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

export class SessionService {
  expiresIn: number;
  dbHelper: SessionDBService;
  JWTService: JWTService;

  constructor(
    expiresIn: number,
    dbHelper: SessionDBService,
    JWTService: JWTService,
  ) {
    this.expiresIn = expiresIn;
    this.dbHelper = dbHelper;
    this.JWTService = JWTService;
  }

  async open(userId: number) {
    const expiresAt = new Date(Date.now() + this.expiresIn);
    const sessions = await this.dbHelper.create(
      userId,
      expiresAt.toISOString(),
    );
    const session = ErrorService.atOneOrThrow(sessions);
    const refreshToken = this.JWTService.signRefreshJwt({
      userId,
      sessionId: session.id,
    });

    return refreshToken;
  }
  close(token: string) {
    const { sessionId } = this.JWTService.verifyRefreshJwt(token);

    return this.dbHelper.delete(sessionId);
  }
  async update(token: string) {
    const { sessionId } = this.JWTService.verifyRefreshJwt(token);
    const expiresAt = new Date(Date.now() + this.expiresIn);
    const sessions = await this.dbHelper.update(
      sessionId,
      expiresAt.toISOString(),
    );
    const session = ErrorService.atOneOrThrow(sessions);

    return this.JWTService.signRefreshJwt({
      userId: session.user_id,
      sessionId: session.id,
    });
  }
  async verify(token: string) {
    if (Math.random() < 0.01) {
      await this.dbHelper.clearExpired();
    }

    const { sessionId } = this.JWTService.verifyRefreshJwt(token);
    const sessions = await this.dbHelper.read(sessionId);
    const session = ErrorService.atOneOrThrow(
      sessions,
      () => new HttpError("SESSION_EXPIRED", 401),
    );

    if (SessionDBService.isExpired(session)) {
      await this.dbHelper.delete(sessionId);
      throw new HttpError("SESSION_EXPIRED", 401);
    }

    return session;
  }
}
