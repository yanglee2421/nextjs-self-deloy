import { z } from "zod";
import { authHelper } from "@/shared/server/auth";
import { routeHelper } from "@/shared/server/route";
import { jwtHelper } from "@/shared/server/jwt";
import { jwtSessions } from "@/shared/server/session";
import { errorHelper } from "@/shared/error";

const signupSchema = z.object({
  phone: z.string().length(11, "手机号必须为11位"),
  password: z.string().min(6, "密码至少6位"),
});

export const POST = routeHelper.createRouteHandler(async (request: Request) => {
  const requestBody = await request.json();
  const { phone, password } = signupSchema.parse(requestBody);
  const users = await authHelper.register(phone, password);
  const user = errorHelper.atOneOrThrow(users);
  const accessToken = jwtHelper.signAccessJwt({ userId: user.id });
  const refreshToken = await jwtSessions.open(user.id);
  const result = { accessToken, refreshToken, userId: user.id };

  return result;
});
