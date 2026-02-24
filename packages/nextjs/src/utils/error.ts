import { z } from "zod";

export const calculateErrorMessage = (error: unknown): string => {
  if (error instanceof z.ZodError) {
    return error.issues.map((err) => err.message).join(", ");
  }

  if (error instanceof Error) {
    return error.message;
  }

  return "An unknown error occurred";
};
