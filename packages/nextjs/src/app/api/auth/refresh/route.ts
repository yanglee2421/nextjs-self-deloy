import { jwtSessions } from "@/shared/server/session";
import { jwtHelper } from "@/shared/server/jwt";
import { routeHelper } from "@/shared/server/route";

export const POST = routeHelper.createRouteHandler(async (request: Request) => {
  const authorizationHeader = routeHelper.getAuthorizationFromRequest(request);
  const token = jwtHelper.authorizationHeaderToToken(authorizationHeader);
  const session = await jwtSessions.verify(token);
  const accessToken = jwtHelper.signAccessJwt({ userId: session.user_id });
  const refreshToken = jwtSessions.update(token);
  const result = { accessToken, refreshToken, userId: session.user_id };

  return result;
});
