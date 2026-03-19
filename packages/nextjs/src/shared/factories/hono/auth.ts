import { atFirstOrThrow } from "@/shared/functions/array";
import { getJWTFromAuthorizationHeader } from "@/shared/functions/jwt";
import { factory } from "@/shared/instances/factory";
import { accessJWT } from "@/shared/instances/middleware";
import { jwtPayload } from "@/shared/instances/schema";
import { zValidator } from "@hono/zod-validator";
import { z } from "zod";

const loginSchema = z.object({
  phone: z.string().length(11, "手机号必须为11位"),
  password: z.string().min(6, "密码至少6位"),
});

export const createAuthApp = () => {
  const app = factory
    .createApp()
    .post("/login", zValidator("json", loginSchema), async (ctx) => {
      const container = ctx.var.service;
      const { phone, password } = ctx.req.valid("json");
      const user = await container.auth.login(phone, password);
      const { refreshToken, session } = await container.session.jwtOpenSession(user.id);
      const accessToken = await container.jwt.signAccessToken({
        userId: user.id,
        sessionId: session.id,
      });
      const result = { accessToken, refreshToken, user };

      return ctx.json(result);
    })
    .post("/signup", zValidator("json", loginSchema), async (ctx) => {
      const { phone, password } = ctx.req.valid("json");
      const helper = ctx.var.service;
      const users = await helper.auth.register(phone, password);
      const user = atFirstOrThrow(users);
      const { refreshToken, session } = await helper.session.jwtOpenSession(user.id);
      const accessToken = await helper.jwt.signAccessToken({
        userId: user.id,
        sessionId: session.id,
      });
      const result = { accessToken, refreshToken, userId: user.id };

      return ctx.json(result);
    })
    .post("/refresh", async (ctx) => {
      const container = ctx.var.service;
      const authorizationHeader = ctx.req.header("Authorization");
      const token = getJWTFromAuthorizationHeader(authorizationHeader);
      const session = await container.session.jwtVerifySession(token);
      const accessToken = await container.jwt.signAccessToken({
        userId: session.user_id,
        sessionId: session.id,
      });
      const refreshToken = await container.session.jwtUpdateSession(token);
      const result = { accessToken, refreshToken, userId: session.user_id };

      return ctx.json(result);
    })
    .post("/whoami", accessJWT, async (ctx) => {
      const container = ctx.var.service;
      const payload = ctx.get("jwtPayload");
      const payloadData = Reflect.get(Object(payload), "data");
      const { userId } = jwtPayload.parse(payloadData);
      const users = await container.user.read(userId);
      const user = atFirstOrThrow(users);

      return ctx.json(user);
    });

  return app;
};
