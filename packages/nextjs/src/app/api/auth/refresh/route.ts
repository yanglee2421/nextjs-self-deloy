import { RouteHelper } from "@/shared/server";

export const POST = RouteHelper.instance.createHandler(
  async (helper, request) => {
    const authorizationHeader =
      RouteHelper.getAuthorizationFromRequest(request);
    const token =
      helper.jwtHelper.authorizationHeaderToToken(authorizationHeader);
    const session = await helper.jwtSessions.verify(token);
    const accessToken = helper.jwtHelper.signAccessJwt({
      userId: session.user_id,
    });
    const refreshToken = await helper.jwtSessions.update(token);
    const result = { accessToken, refreshToken, userId: session.user_id };

    return result;
  },
);
