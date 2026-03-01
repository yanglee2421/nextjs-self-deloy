import { z } from "zod";
import { ServiceContainer } from "@/shared/server";

const loginSchema = z.object({
  phone: z.string().length(11, "手机号必须为11位"),
  password: z.string().min(6, "密码至少6位"),
});

export const POST = ServiceContainer.instance.createHandler(
  async (container, request) => {
    const requestBody = await request.json();
    const { phone, password } = loginSchema.parse(requestBody);
    const user = await container.authHelper.login(phone, password);
    const refreshToken = await container.jwtSessions.open(user.id);
    const accessToken = container.jwtHelper.signAccessJwt({ userId: user.id });
    const result = { accessToken, refreshToken, user };

    return result;
  },
);
