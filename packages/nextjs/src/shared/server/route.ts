import { calculateErrorMessage, calculateStatusCode } from "@/shared/error";
import { jwtHelper } from "./jwt";
import type { JWTHelper } from "./jwt";

type CallbackFn<TArgs extends unknown[], TReturn> = (...args: TArgs) => TReturn;

export class RouteHelper {
  #jwtInstance: JWTHelper;

  constructor(jwt: JWTHelper) {
    this.#jwtInstance = jwt;
  }

  createRouteHandler<TArgs extends unknown[]>(
    callbackFn: CallbackFn<TArgs, unknown>,
  ) {
    return async (...args: TArgs): Promise<Response> => {
      try {
        const result = await Promise.try(callbackFn, ...args);

        if (result instanceof Response) {
          return result;
        }

        return Response.json(result, { status: 200 });
      } catch (error) {
        console.error(error);

        return Response.json(
          { error: calculateErrorMessage(error) },
          { status: calculateStatusCode(error) },
        );
      }
    };
  }
  verifyAccessTokenFromRequest(request: Request) {
    const token = this.getAccessTokenFromRequest(request);

    try {
      const result = this.#jwtInstance.verifyAccessJwt(token);

      return result;
    } catch (error) {
      if (this.#jwtInstance.isExpiredError(error)) {
        throw new Error("ACCESS_TOKEN_EXPIRED", { cause: 401 });
      }

      throw new Error("无效的访问令牌", { cause: 401 });
    }
  }
  verifyRefreshTokenFromRequest(request: Request) {
    const token = this.getAccessTokenFromRequest(request);

    try {
      const result = this.#jwtInstance.verifyRefreshJwt(token);

      return result;
    } catch (error) {
      if (this.#jwtInstance.isExpiredError(error)) {
        /**
         * Return a different message from ACCESS_TOKEN_EXPIRED
         * to prevent the client from entering an infinite loop refreshing the token.
         */
        throw new Error("REFRESH_TOKEN_EXPIRED", { cause: 401 });
      }

      throw new Error("无效的刷新令牌", { cause: 401 });
    }
  }
  getAccessTokenFromRequest(request: Request) {
    const authorizationHeader = request.headers.get("authorization");
    const [schema, token] = authorizationHeader?.split(" ") ?? [];

    if (schema !== "Bearer") {
      throw new Error("无效的认证信息", { cause: 401 });
    }

    if (!token) {
      throw new Error("缺少认证信息", { cause: 401 });
    }

    return token;
  }
  signAccessToken(payload: object) {
    return this.#jwtInstance.signAccessJwt(payload);
  }
  signRefreshToken(payload: object) {
    return this.#jwtInstance.signRefreshJwt(payload);
  }
}

export const routeHelper = new RouteHelper(jwtHelper);
