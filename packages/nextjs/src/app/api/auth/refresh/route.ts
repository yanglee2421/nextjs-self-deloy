import { routeHelper } from "@/shared/server/route";
import { userHelper } from "@/shared/server/user";

export const POST = routeHelper.createRouteHandler(async (request: Request) => {
  const { payload } = routeHelper.verifyRefreshTokenFromRequest(request);

  if (typeof payload !== "object") {
    throw new Error("无效的刷新令牌", { cause: 401 });
  }

  if (!payload) {
    throw new Error("无效的刷新令牌", { cause: 401 });
  }

  const user = userHelper.getUserById(payload.id);

  if (!user) {
    throw new Error("用户不存在", { cause: 404 });
  }

  const accessToken = routeHelper.signAccessToken(user);
  const refreshToken = routeHelper.signRefreshToken(user);
  const result = { accessToken, refreshToken, user };

  return result;
});
