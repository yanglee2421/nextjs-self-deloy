import { z } from "zod";
import { authHelper } from "@/shared/server/auth";
import { routeHelper } from "@/shared/server/route";

const signupSchema = z.object({
  phone: z.string().length(11, "手机号必须为11位"),
  password: z.string().min(6, "密码至少6位"),
});

export const POST = routeHelper.createRouteHandler(async (request: Request) => {
  const requestBody = await request.json();
  const { phone, password } = signupSchema.parse(requestBody);
  const users = await authHelper.register(phone, password);
  const user = users.at(0);

  if (!user) {
    throw new Error("注册失败", { cause: 500 });
  }

  const accessToken = routeHelper.signAccessToken(user);
  const refreshToken = routeHelper.signRefreshToken(user);
  const result = { accessToken, refreshToken, user };

  return result;
});
