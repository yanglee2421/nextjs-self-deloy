import z from "zod";
import { JWTHelper } from "./server/jwt";

export class HttpError extends Error {
  statusCode: number;

  constructor(message: string, statusCode: number) {
    super(message);
    this.statusCode = statusCode;
  }
}

export class UnauthorizedError extends HttpError {
  constructor(message: string = "Unauthorized", statusCode: number = 401) {
    super(message, statusCode);
  }
}

export class NotFoundError extends HttpError {
  constructor(message: string = "Not Found", statusCode: number = 404) {
    super(message, statusCode);
  }
}

export class ErrorService {
  #jwtHelper: JWTHelper;

  constructor(jwtHelper: JWTHelper) {
    this.#jwtHelper = jwtHelper;
  }

  calculateErrorMessage(
    error: unknown,
    defaultMessage: string = "An error occurred",
  ) {
    if (this.#jwtHelper.isExpiredError(error)) {
      return "ACCESS_TOKEN_EXPIRED";
    }

    if (error instanceof z.ZodError) {
      return JSON.stringify(
        Object.fromEntries(
          Array.from(
            Map.groupBy(error.issues, (issue) => issue.path.join(".")),
            ([key, issuses]) => [
              key,
              issuses.map((issue) => issue.message).join(", "),
            ],
          ),
        ),
      );
    }

    if (error instanceof Error) {
      return error.message;
    }

    if (typeof error === "string") {
      return error;
    }

    return defaultMessage;
  }

  calculateErrorStatusCode(error: unknown, defaultStatusCode: number = 500) {
    if (this.#jwtHelper.isExpiredError(error)) {
      return 401;
    }

    if (this.#jwtHelper.isNotBeforeError(error)) {
      return 401;
    }

    if (this.#jwtHelper.isJsonWebTokenError(error)) {
      return 401;
    }

    if (error instanceof HttpError) {
      return error.statusCode;
    }

    if (error instanceof z.ZodError) {
      return 422;
    }

    if (error instanceof Error) {
      return typeof error.cause === "number" ? error.cause : 500;
    }

    return defaultStatusCode;
  }

  static atOneOrThrow<TElement, TError extends Error>(
    list: TElement[],
    createError?: () => TError,
  ): TElement {
    const [element] = list;

    if (element) {
      return element;
    }

    if (typeof createError === "function") {
      throw createError();
    }

    throw new NotFoundError("Element not found.");
  }
}

export { ErrorService as ErrorHelper };
