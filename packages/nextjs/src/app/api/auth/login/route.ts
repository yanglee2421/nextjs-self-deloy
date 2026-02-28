import { z } from "zod";
import { authHelper } from "@/shared/server/auth";
import { routeHelper } from "@/shared/server/route";
import { jwtSessions } from "@/shared/server/session";
import { jwtHelper } from "@/shared/server/jwt";

const loginSchema = z.object({
  phone: z.string().length(11, "手机号必须为11位"),
  password: z.string().min(6, "密码至少6位"),
});

export const POST = routeHelper.createRouteHandler(async (request: Request) => {
  const requestBody = await request.json();
  const { phone, password } = loginSchema.parse(requestBody);
  const user = await authHelper.login(phone, password);
  const refreshToken = await jwtSessions.open(user.id);
  const accessToken = jwtHelper.signAccessJwt({ userId: user.id });
  const result = { accessToken, refreshToken, user };

  return result;
});
