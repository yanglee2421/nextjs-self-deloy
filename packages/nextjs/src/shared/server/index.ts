import { ErrorHelper } from "@/shared/error";
import { AuthHelper } from "@/shared/server/auth";
import { JWTHelper } from "@/shared/server/jwt";
import {
  CookieSessionService,
  JWTSessions,
  SessionCookieHelper,
  SessionDBHelper,
} from "@/shared/server/session";
import { Hash } from "./hash";
import { UserHelper } from "./user";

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

  authHelper: AuthHelper;
  jwtHelper: JWTHelper;
  errorHelper: ErrorHelper;
  jwtSessions: JWTSessions;
  sessionHelper: CookieSessionService;
  cookieSessionService: CookieSessionService;
  userHelper: UserHelper;

  private constructor() {
    const jwtHelper = new JWTHelper({
      accessTokenSecret:
        process.env.ACCESS_TOKEN_SECRET || "default_access_token_secret",
      refreshTokenSecret:
        process.env.REFRESH_TOKEN_SECRET || "default_refresh_token_secret",
    });
    const hash = new Hash(10);
    const userHelper = new UserHelper(hash);
    const authHelper = new AuthHelper(hash);
    const errorHelper = new ErrorHelper(jwtHelper);
    const SESSION_EXPIRE_TIME = 1000 * 60 * 60 * 24 * 7;
    const SESSION_STABLE_TIME = 1000 * 60 * 60 * 24;
    const sessionDBHelper = new SessionDBHelper();
    const sessionCookieHelper = new SessionCookieHelper("sessionId");
    const cookieSessionService = new CookieSessionService(
      // 7 days
      SESSION_EXPIRE_TIME,
      // 1 day
      SESSION_STABLE_TIME,
      sessionDBHelper,
      sessionCookieHelper,
    );
    const jwtSessions = new JWTSessions(
      SESSION_EXPIRE_TIME,
      sessionDBHelper,
      jwtHelper,
    );

    this.jwtHelper = jwtHelper;
    this.authHelper = authHelper;
    this.userHelper = userHelper;
    this.jwtSessions = jwtSessions;
    this.errorHelper = errorHelper;
    this.sessionHelper = cookieSessionService;
    this.cookieSessionService = cookieSessionService;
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
          { error: this.errorHelper.calculateErrorMessage(error) },
          { status: this.errorHelper.calculateErrorStatusCode(error) },
        );
      }
    };
  }
}

export { ServiceContainer as RouteHelper };
