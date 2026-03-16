import { JWT } from "@/shared/factories/jwt";
import { ServiceContainer } from "@/shared/server";
import { Hono } from "hono";
import { getCookie, setCookie } from "hono/cookie";
import { HTTPException } from "hono/http-exception";
import { handle } from "hono/vercel";

const createHonoApp = () => {
  const app = new Hono().basePath("/api");
  const jwt = new JWT(
    process.env.ACCESS_TOKEN_SECRET || "default_access_token_secret",
    process.env.REFRESH_TOKEN_SECRET || "default_refresh_token_secret",
    // 15 minutes
    15 * 60,
    // 7 days
    7 * 24 * 60 * 60,
  );

  app.onError((error, ctx) => {
    if (error instanceof HTTPException) {
      return ctx.json(
        {
          error: ServiceContainer.instance.errorService.calculateErrorMessage(
            error.message,
          ),
        },
        error.status,
      );
    }

    return ctx.json(
      {
        message: ServiceContainer.instance.errorService.calculateErrorMessage(
          error.message,
        ),
      },
      500,
    );
  });

  app.notFound((ctx) => {
    return ctx.json({ message: "Not Found" }, 404);
  });

  app.get("/hello", (c) => {
    const value = getCookie(c, "hello");
    const session = getCookie(c, "sessionId");

    return c.json({
      message: "Hello Next.js!",
      value,
      session,
    });
  });

  app.post("/hello", (ctx) => {
    setCookie(ctx, "hello", "hello");

    return ctx.json({
      message: "hello Next.js post",
    });
  });

  app.get("/cabinet", jwt.createMiddleware(), async (ctx) => {
    const authorization = ctx.req.header("Authorization");
    const token =
      ServiceContainer.instance.jwtService.authorizationHeaderToToken(
        authorization,
      );
    const data =
      await ServiceContainer.instance.jwtSessionService.verify(token);

    return ctx.json({
      data,
    });
  });

  return app;
};

const app = createHonoApp();
export const GET = handle(app);
export const POST = handle(app);
