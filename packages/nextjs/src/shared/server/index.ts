import { createDB, type DB } from "@/db";
import { ErrorService } from "@/shared/error";
import { AuthService } from "@/shared/server/auth";
import { JWTService } from "@/shared/server/jwt";
import {
  CookieSessionService,
  JWTSessionService,
  SessionCookieService,
  SessionDBService,
} from "@/shared/server/session";
import { CabinetService } from "./cabinet";
import { FeedbackService } from "./Feedback";
import { HashService } from "./hash";
import { OrderService } from "./order";
import { PaymentRecordService } from "./paymentRecord";
import { SocketService } from "./socket";
import { UserService } from "./user";

type CallbackFn<TArgs extends unknown[], TReturn> = (...args: TArgs) => TReturn;

export class ServiceContainer {
  static #instance: ServiceContainer;
  static get instance() {
    if (!ServiceContainer.#instance) {
      ServiceContainer.#instance = new ServiceContainer();
    }

    return ServiceContainer.#instance;
  }
  static getAuthorizationFromRequest(request: Request) {
    const authorizationHeader = request.headers.get("authorization");

    return authorizationHeader;
  }

  // Database
  db: DB;

  // Session
  jwtService: JWTService;
  jwtSessionService: JWTSessionService;
  cookieSessionService: CookieSessionService;

  // Others
  errorService: ErrorService;
  authService: AuthService;
  cabinetService: CabinetService;
  socketService: SocketService;
  userService: UserService;
  orderService: OrderService;
  paymentRecordService: PaymentRecordService;
  feedbackService: FeedbackService;

  // Alias
  /**
   * @deprecated use authService instead
   */
  authHelper: AuthService;
  /**
   * @deprecated use errorService instead
   */
  errorHelper: ErrorService;
  /**
   * @deprecated use jwtService instead
   */
  jwtHelper: JWTService;
  /**
   * @deprecated use jwtSessionService instead
   */
  jwtSessions: JWTSessionService;
  /**
   * @deprecated use cookieSessionService instead
   */
  sessionHelper: CookieSessionService;
  /**
   * @deprecated use userService instead
   */
  userHelper: UserService;

  private constructor() {
    // Database
    const connectionString =
      "postgresql://postgres:test123456@localhost:5432/postgres";
    const db = createDB(connectionString);

    // Sessions
    const SESSION_EXPIRE_TIME = 1000 * 60 * 60 * 24 * 7;
    const SESSION_STABLE_TIME = 1000 * 60 * 60 * 24;
    const sessionDBService = new SessionDBService(db);
    const jwtService = new JWTService({
      accessTokenSecret:
        process.env.ACCESS_TOKEN_SECRET || "default_access_token_secret",
      refreshTokenSecret:
        process.env.REFRESH_TOKEN_SECRET || "default_refresh_token_secret",
      accessExpiresIn: 15,
    });
    const sessionCookieService = new SessionCookieService("sessionId");
    const cookieSessionService = new CookieSessionService(
      // 7 days
      SESSION_EXPIRE_TIME,
      // 1 day
      SESSION_STABLE_TIME,
      sessionDBService,
      sessionCookieService,
    );
    const jwtSessionService = new JWTSessionService(
      SESSION_EXPIRE_TIME,
      sessionDBService,
      jwtService,
    );

    // Other Services
    const hash = new HashService(10);
    const errorService = new ErrorService(jwtService);
    const authService = new AuthService(hash, db);
    const userService = new UserService(hash, db);
    const cabinetService = new CabinetService(db);
    const socketService = new SocketService(db);
    const orderService = new OrderService(db);
    const paymentRecordService = new PaymentRecordService(db);
    const feedbackService = new FeedbackService(db);

    this.db = db;

    this.jwtService = jwtService;
    this.jwtSessionService = jwtSessionService;
    this.cookieSessionService = cookieSessionService;

    this.authService = authService;
    this.cabinetService = cabinetService;
    this.errorService = errorService;
    this.userService = userService;
    this.socketService = socketService;
    this.orderService = orderService;
    this.paymentRecordService = paymentRecordService;
    this.feedbackService = feedbackService;

    // Alias
    this.authHelper = this.authService;
    this.errorHelper = this.errorService;
    this.jwtHelper = this.jwtService;
    this.jwtSessions = this.jwtSessionService;
    this.sessionHelper = this.cookieSessionService;
    this.userHelper = this.userService;
  }

  createHandler<TRouteContext>(
    callbackFn: CallbackFn<[ServiceContainer, Request, TRouteContext], unknown>,
  ) {
    return async (...args: [Request, TRouteContext]): Promise<Response> => {
      try {
        const result = await Promise.try(callbackFn, this, ...args);

        if (result instanceof Response) {
          return result;
        }

        return Response.json(result, { status: 200 });
      } catch (error) {
        console.error(error);

        return Response.json(
          { error: this.errorService.calculateErrorMessage(error) },
          { status: this.errorService.calculateErrorStatusCode(error) },
        );
      }
    };
  }
}

export { ServiceContainer as RouteHelper };
