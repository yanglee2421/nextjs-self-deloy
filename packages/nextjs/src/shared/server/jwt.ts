import jwt from "jsonwebtoken";

type JwtConstructorOptions = {
  accessTokenSecret?: string;
  refreshTokenSecret?: string;
  accessExpiresIn?: jwt.SignOptions["expiresIn"];
  refreshExpiresIn?: jwt.SignOptions["expiresIn"];
  algorithm?: jwt.Algorithm;
};

export class JWTHelper {
  #ACCESS_TOKEN_SECRET: string;
  #REFRESH_TOKEN_SECRET: string;
  #accessExpiresIn: jwt.SignOptions["expiresIn"];
  #refreshExpiresIn: jwt.SignOptions["expiresIn"];
  #algorithm: jwt.Algorithm;

  constructor({
    accessTokenSecret = "default_access_token_secret",
    refreshTokenSecret = "default_refresh_token_secret",
    accessExpiresIn = "15m",
    refreshExpiresIn = "7d",
    algorithm = "HS256",
  }: JwtConstructorOptions = {}) {
    this.#ACCESS_TOKEN_SECRET = accessTokenSecret;
    this.#REFRESH_TOKEN_SECRET = refreshTokenSecret;
    this.#accessExpiresIn = accessExpiresIn;
    this.#refreshExpiresIn = refreshExpiresIn;
    this.#algorithm = algorithm;
  }

  signAccessJwt(payload: object) {
    return jwt.sign(payload, this.#ACCESS_TOKEN_SECRET, {
      expiresIn: this.#accessExpiresIn,
      algorithm: this.#algorithm,
    });
  }
  signRefreshJwt(payload: object) {
    return jwt.sign(payload, this.#REFRESH_TOKEN_SECRET, {
      expiresIn: this.#refreshExpiresIn,
      algorithm: this.#algorithm,
    });
  }
  verifyAccessJwt(token: string) {
    return jwt.verify(
      token,
      this.#ACCESS_TOKEN_SECRET,
      this.getAccessVerifyOptions(),
    );
  }
  verifyRefreshJwt(token: string) {
    return jwt.verify(
      token,
      this.#REFRESH_TOKEN_SECRET,
      this.getRefreshVerifyOptions(),
    );
  }
  getAccessSignOptions() {
    return {
      expiresIn: this.#accessExpiresIn,
      algorithm: this.#algorithm,
    } satisfies jwt.SignOptions;
  }
  getRefreshSignOptions() {
    return {
      expiresIn: this.#refreshExpiresIn,
      algorithm: this.#algorithm,
    } satisfies jwt.SignOptions;
  }
  getAccessVerifyOptions() {
    return {
      algorithms: [this.#algorithm],
      complete: true,
    } satisfies jwt.VerifyOptions;
  }
  getRefreshVerifyOptions() {
    return {
      algorithms: [this.#algorithm],
      complete: true,
    } satisfies jwt.VerifyOptions;
  }
  decodeJwt(token: string) {
    return jwt.decode(token);
  }
  isExpiredError(error: unknown): error is jwt.TokenExpiredError {
    return error instanceof jwt.TokenExpiredError;
  }
  isJwtError(error: unknown): error is jwt.JsonWebTokenError {
    return error instanceof jwt.JsonWebTokenError;
  }
  isNotBeforeError(error: unknown): error is jwt.NotBeforeError {
    return error instanceof jwt.NotBeforeError;
  }
}

export const jwtHelper = new JWTHelper({
  accessTokenSecret:
    process.env.ACCESS_TOKEN_SECRET || "default_access_token_secret",
  refreshTokenSecret:
    process.env.REFRESH_TOKEN_SECRET || "default_refresh_token_secret",
});
