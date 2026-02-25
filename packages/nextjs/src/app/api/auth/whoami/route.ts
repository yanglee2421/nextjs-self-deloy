import { verifyJwtFromRequest } from "@/shared/server/jwt";
import { createRouteHandler } from "@/shared/server/route";

export const POST = createRouteHandler(async (request: Request) => {
  const result = await verifyJwtFromRequest(request);

  return result;
});
