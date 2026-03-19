import { createAuthApp } from "@/shared/factories/hono/auth";
import { createRootApp } from "@/shared/factories/hono/root";
import { factory } from "@/shared/instances/factory";
import { getCookie, setCookie } from "hono/cookie";
import { handle } from "hono/vercel";

const getHello = factory.createHandlers((c) => {
  const value = getCookie(c, "hello");
  const session = getCookie(c, "sessionId");

  return c.json({
    message: "Hello Next.js!",
    value,
    session,
  });
});

const postHello = factory.createHandlers((ctx) => {
  setCookie(ctx, "hello", "hello");

  return ctx.json({
    message: "hello Next.js post",
  });
});

const createDemoApp = () => {
  const app = factory.createApp();

  app.get("/hello", ...getHello);
  app.post("/hello", ...postHello);

  return app;
};

const createHonoApp = () => {
  const app = createRootApp();
  const demo = createDemoApp();
  const auth = createAuthApp();

  app.route("/auth", auth);
  app.route("/demo", demo);

  return app;
};

const app = createHonoApp();
export const GET = handle(app);
export const POST = handle(app);
