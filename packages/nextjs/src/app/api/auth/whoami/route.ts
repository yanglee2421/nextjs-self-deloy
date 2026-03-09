import { ErrorService, NotFoundError } from "@/shared/error";
import { RouteHelper } from "@/shared/server";

export const POST = RouteHelper.instance.createHandler(
  async (container, request: Request) => {
    const authorizationHeader =
      RouteHelper.getAuthorizationFromRequest(request);
    const token =
      container.jwtService.authorizationHeaderToToken(authorizationHeader);
    const jwtPayload = container.jwtService.verifyAccessJwt(token);
    const users = await container.userService.read(jwtPayload.userId);
    const user = ErrorService.atOneOrThrow(
      users,
      () => new NotFoundError("用户不存在"),
    );

    return user;
  },
);
