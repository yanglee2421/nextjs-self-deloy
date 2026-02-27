import { userHelper } from "@/shared/server/user";
import { routeHelper } from "@/shared/server/route";

export const POST = routeHelper.createRouteHandler(async (request: Request) => {
  const { payload } = routeHelper.verifyAccessTokenFromRequest(request);

  if (typeof payload !== "object") {
    throw new Error("无效的访问令牌", { cause: 401 });
  }

  if (!payload) {
    throw new Error("无效的访问令牌", { cause: 401 });
  }

  const user = await userHelper.getUserById(payload.id);

  return user;
});
