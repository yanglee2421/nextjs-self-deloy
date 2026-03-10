import { z } from "zod";
import { RouteHelper } from "@/shared/server";
import { ErrorHelper } from "@/shared/error";

const signupSchema = z.object({
  phone: z.string().length(11, "手机号必须为11位"),
  password: z.string().min(6, "密码至少6位"),
});

export const POST = RouteHelper.instance.createHandler(
  async (helper, request: Request) => {
    const requestBody = await request.json();
    const { phone, password } = signupSchema.parse(requestBody);
    const users = await helper.authService.register(phone, password);
    const user = ErrorHelper.atOneOrThrow(users);
    const accessToken = helper.jwtService.signAccessJwt({ userId: user.id });
    const refreshToken = await helper.jwtSessionService.open(user.id);
    const result = { accessToken, refreshToken, userId: user.id };

    return result;
  },
);
