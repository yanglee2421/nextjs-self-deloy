import { z } from "zod";

type CallbackFn<TArgs extends unknown[], TReturn> = (...args: TArgs) => TReturn;

export const calculateErrorMessage = (error: unknown): string => {
  if (error instanceof z.ZodError) {
    return error.issues.map((err) => err.message).join(", ");
  }

  if (error instanceof Error) {
    return error.message;
  }

  return "An unknown error occurred";
};

const calculateStatusCode = (error: unknown): number => {
  if (error instanceof z.ZodError) {
    return 400;
  }

  if (!(error instanceof Error)) {
    return 500;
  }

  if (typeof error.cause !== "number") {
    return 500;
  }

  return error.cause;
};

export const createErrorHandler = <TArgs extends unknown[], TReturn>(
  callbackFn: CallbackFn<TArgs, TReturn>,
) => {
  return async (...args: TArgs) => {
    try {
      const result = await Promise.try(() => callbackFn(...args));

      return result;
    } catch (error) {
      return Response.json(
        { error: calculateErrorMessage(error) },
        {
          status: calculateStatusCode(error),
          headers: { "Content-Type": "application/json" },
        },
      );
    }
  };
};
