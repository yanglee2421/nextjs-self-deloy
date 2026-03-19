import { factory } from "@/shared/instances/factory";
import { jwt } from "hono/jwt";

export const accessJWT = factory.createMiddleware(async (c, n) => {
  const service = c.var.service;

  return jwt({
    secret: service.jwt.accessSecret,
    alg: service.jwt.algorithm,
  })(c, n);
});
