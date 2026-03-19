import type { JWT } from "@/shared/factories/services/jwt";
import { HTTPException } from "hono/http-exception";
import z from "zod";

export class ErrorService {
  private jwt: JWT;

  constructor(jwt: JWT) {
    this.jwt = jwt;
  }

  calculateErrorMessage(error: unknown, defaultMessage: string = "An error occurred") {
    if (this.jwt.isExpiredError(error)) {
      return "ACCESS_TOKEN_EXPIRED";
    }

    if (error instanceof z.ZodError) {
      return JSON.stringify(
        Object.fromEntries(
          Array.from(
            Map.groupBy(error.issues, (issue) => issue.path.join(".")),
            ([key, issuses]) => [key, issuses.map((issue) => issue.message).join(", ")],
          ),
        ),
      );
    }

    if (error instanceof HTTPException) {
      return error.message;
    }

    if (error instanceof Error) {
      return error.message;
    }

    if (typeof error === "string") {
      return error;
    }

    return defaultMessage;
  }

  calculateErrorStatusCode(error: unknown) {
    if (error instanceof z.ZodError) {
      return 422 as const;
    }

    if (error instanceof HTTPException) {
      return error.status;
    }

    return 500 as const;
  }
}
