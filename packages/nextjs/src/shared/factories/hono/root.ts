import { factory } from "@/shared/instances/factory";

export const createRootApp = () => {
  const app = factory
    .createApp()
    .basePath("/api")
    .onError((error, ctx) => {
      console.error("root error", error.message);

      const service = ctx.var.service;
      const message = service.error.calculateErrorMessage(error);
      const status = service.error.calculateErrorStatusCode(error);

      return ctx.json({ error: message }, status);
    })
    .notFound((ctx) => {
      return ctx.json({ error: "Not Found" }, 404);
    });

  return app;
};
