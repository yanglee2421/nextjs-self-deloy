import { createFactory } from "hono/factory";
import type { ServiceContainer } from "../factories/services";
import { serviceContainer } from "./service";

interface Env {
  Bindings: {
    name: string;
  };
  Variables: {
    service: ServiceContainer;
  };
}

export const factory = createFactory<Env>({
  initApp: (app) => {
    app.use(async (ctx, next) => {
      ctx.set("service", serviceContainer);
      await next();
    });
  },
});
