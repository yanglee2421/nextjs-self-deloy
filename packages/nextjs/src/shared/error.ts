import { z } from "zod";

export const calculateErrorMessage = (
  error: unknown,
  fallbackMessage = "An unknown error occurred",
): string => {
  if (error instanceof z.ZodError) {
    return error.issues.map((err) => err.message).join(", ");
  }

  if (error instanceof Error) {
    return error.message;
  }

  return fallbackMessage;
};

export const calculateStatusCode = (error: unknown): number => {
  if (error instanceof z.ZodError) {
    return 422;
  }

  if (!(error instanceof Error)) {
    return 500;
  }

  if (typeof error.cause !== "number") {
    return 500;
  }

  return error.cause;
};
