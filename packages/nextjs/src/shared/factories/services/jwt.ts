import { isError } from "@/shared/functions/error";
import type { JWTPayload } from "@/shared/instances/schema";
import { jwtPayload } from "@/shared/instances/schema";
import { decode, jwt, sign, verify } from "hono/jwt";

export class JWT {
  readonly algorithm = "HS256" as const;
  readonly accessSecret: string;
  readonly refreshSecret: string;
  private accessExpiresIn: number;
  private refreshExpiresIn: number;

  constructor(
    accessSecret: string,
    refreshSecret: string,
    accessExpiresIn: number,
    refreshExpiresIn: number,
  ) {
    this.accessSecret = accessSecret;
    this.refreshSecret = refreshSecret;
    this.accessExpiresIn = accessExpiresIn;
    this.refreshExpiresIn = refreshExpiresIn;
  }

  // Core
  signAccessToken(data: JWTPayload) {
    return sign(
      {
        exp: this.resolveExpiresIn(this.accessExpiresIn),
        data,
      },
      this.accessSecret,
    );
  }
  signRefreshToken(data: JWTPayload) {
    return sign(
      {
        exp: this.resolveExpiresIn(this.refreshExpiresIn),
        data,
      },
      this.refreshSecret,
    );
  }
  async verifyAccessToken(token: string) {
    const result = await verify(token, this.accessSecret, {
      alg: this.algorithm,
    });

    return jwtPayload.parse(result.data);
  }
  async verifyRefreshToken(token: string) {
    const result = await verify(token, this.refreshSecret, {
      alg: this.algorithm,
    });

    return jwtPayload.parse(result.data);
  }

  // Utils
  decodeToken(token: string) {
    return decode(token);
  }
  isExpiredError(param: unknown) {
    const paramIsError = isError(param);
    if (!paramIsError) return false;

    const cause = param.cause;
    const causeIsError = isError(cause);
    if (!causeIsError) return false;

    return cause.name === "JwtTokenExpired";
  }
  isNotBeforeError(param: unknown) {
    const paramIsError = isError(param);
    if (!paramIsError) return false;

    const cause = param.cause;
    const causeIsError = isError(cause);
    if (!causeIsError) return false;

    return cause.name === "JwtTokenNotBefore";
  }
  isJsonWebTokenError(param: unknown) {
    const paramIsError = isError(param);
    if (!paramIsError) return false;

    const cause = param.cause;
    const causeIsError = isError(cause);
    if (!causeIsError) return false;

    switch (cause.name) {
      case "JwtAlgorithmNotImplemented":
      case "JwtTokenInvalid":
      case "JwtTokenNotBefore":
      case "JwtTokenExpired":
      case "JwtTokenIssuedAt":
      case "JwtTokenIssuer":
      case "JwtTokenSignatureMismatched":
        return true;
      default:
        return false;
    }
  }
  private resolveExpiresIn(expiresIn: number) {
    return Math.floor(Date.now() / 1000) + expiresIn;
  }

  // Edge Framewokr
  createMiddleware() {
    return jwt({
      secret: this.accessSecret,
      alg: this.algorithm,
    });
  }
}
