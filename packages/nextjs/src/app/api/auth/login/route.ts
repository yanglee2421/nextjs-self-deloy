import { z } from "zod";
import { authHelper } from "@/shared/server/auth";
import { routeHelper } from "@/shared/server/route";

const loginSchema = z.object({
  phone: z.string().length(11, "手机号必须为11位"),
  password: z.string().min(6, "密码至少6位"),
});

export const POST = routeHelper.createRouteHandler(async (request: Request) => {
  const requestBody = await request.json();
  const { phone, password } = loginSchema.parse(requestBody);
  const user = await authHelper.login(phone, password);
  const jwtPayload = { ...user, password: void 0 };
  const accessToken = routeHelper.signAccessToken(jwtPayload);
  const refreshToken = routeHelper.signRefreshToken(jwtPayload);
  const result = { accessToken, refreshToken, user };

  return result;
});
