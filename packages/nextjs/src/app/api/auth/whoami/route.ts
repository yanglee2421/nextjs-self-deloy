import { userHelper } from "@/shared/server/user";
import { routeHelper } from "@/shared/server/route";
import { jwtHelper } from "@/shared/server/jwt";

export const POST = routeHelper.createRouteHandler(async (request: Request) => {
  const authorizationHeader = routeHelper.getAuthorizationFromRequest(request);
  const token = jwtHelper.authorizationHeaderToToken(authorizationHeader);
  const { userId } = jwtHelper.verifyAccessJwt(token);
  const user = await userHelper.getUserById(userId);

  return user;
});
