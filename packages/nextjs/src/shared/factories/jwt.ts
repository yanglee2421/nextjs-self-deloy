import { type JWTPayload, jwtPayload } from "@/shared/instances/schema";
import { decode, jwt, sign, verify } from "hono/jwt";

export class JWT {
  private accessSecret: string;
  private refreshSecret: string;

  constructor(accessSecret: string, refreshSecret: string) {
    this.accessSecret = accessSecret;
    this.refreshSecret = refreshSecret;
  }

  // Core
  signAccessToken(data: JWTPayload, expiresIn: number = 60 * 30) {
    return sign(
      {
        exp: this.resolveExpiresIn(expiresIn),
        data,
      },
      this.accessSecret,
    );
  }
  signRefreshToken(data: JWTPayload, expiresIn: number = 60 * 60 * 24 * 7) {
    return sign(
      {
        exp: this.resolveExpiresIn(expiresIn),
        data,
      },
      this.refreshSecret,
    );
  }
  async verifyAccessToken(token: string) {
    const result = await verify(token, this.accessSecret, {
      alg: "HS256",
    });

    return jwtPayload.parse(result.data);
  }
  async verifyRefreshToken(token: string) {
    const result = await verify(token, this.refreshSecret, {
      alg: "HS256",
    });

    return jwtPayload.parse(result.data);
  }

  // Utils
  decodeToken(token: string) {
    return decode(token);
  }
  isExpiredError(error: unknown) {
    if (!(error instanceof Error)) {
      return false;
    }

    return error.name === "JwtTokenExpired";
  }
  isNotBeforeError(error: unknown) {
    if (!(error instanceof Error)) {
      return false;
    }

    return error.name === "JwtTokenNotBefore";
  }
  isJsonWebTokenError(error: unknown) {
    if (!(error instanceof Error)) {
      return false;
    }

    switch (error.name) {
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
      alg: "HS256",
    });
  }
}
