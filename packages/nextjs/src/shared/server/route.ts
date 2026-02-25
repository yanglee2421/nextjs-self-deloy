import { calculateErrorMessage, calculateStatusCode } from "@/shared/error";

type CallbackFn<TArgs extends unknown[], TReturn> = (...args: TArgs) => TReturn;

export const createRouteHandler = <TArgs extends unknown[]>(
  callbackFn: CallbackFn<TArgs, unknown>,
) => {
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
};
