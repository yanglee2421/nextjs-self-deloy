import { RouteHelper } from "@/shared/server";

export const POST = RouteHelper.instance.createHandler(
  async (container, request) => {
    const authorizationHeader =
      RouteHelper.getAuthorizationFromRequest(request);
    const token =
      container.jwtService.authorizationHeaderToToken(authorizationHeader);
    const session = await container.jwtSessionService.verify(token);
    const accessToken = container.jwtService.signAccessJwt({
      userId: session.user_id,
    });
    const refreshToken = await container.jwtSessionService.update(token);
    const result = { accessToken, refreshToken, userId: session.user_id };

    return result;
  },
);
