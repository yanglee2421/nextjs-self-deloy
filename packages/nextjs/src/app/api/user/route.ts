import { z } from "zod";
import { jwtHelper } from "@/shared/server/jwt";
import { userHelper } from "@/shared/server/user";
import { routeHelper } from "@/shared/server/route";

const getUsersSchema = z.object({
  pageIndex: z.int().min(0).default(0),
  pageSize: z.int().min(1).max(100).default(20),
  phone: z.string().min(1).max(11).optional(),
  nickname: z.string().min(1).max(50).optional(),
});

export const GET = routeHelper.createRouteHandler(async (request: Request) => {
  const authorizationHeader = routeHelper.getAuthorizationFromRequest(request);
  const token = jwtHelper.authorizationHeaderToToken(authorizationHeader);
  jwtHelper.verifyAccessJwt(token);

  const body = await request.json();
  const params = getUsersSchema.parse(body);
  const { pageIndex, pageSize, phone } = params;

  const { rows, total } = await userHelper.getUsers({
    pageIndex,
    pageSize,
    phone,
  });

  return { rows, total };
});
