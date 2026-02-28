import { errorHelper } from "@/shared/error";

type CallbackFn<TArgs extends unknown[], TReturn> = (...args: TArgs) => TReturn;

export class RouteHelper {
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
          { error: errorHelper.calculateErrorMessage(error) },
          { status: errorHelper.calculateErrorStatusCode(error) },
        );
      }
    };
  }

  getAuthorizationFromRequest(request: Request) {
    const authorizationHeader = request.headers.get("authorization");

    return authorizationHeader;
  }
}

export const routeHelper = new RouteHelper();
