import { routeHelper } from "@/shared/server/route";
import { userHelper } from "@/shared/server/user";
import { z } from "zod";

const getUsersSchema = z.object({
  pageIndex: z.int().min(0).default(0),
  pageSize: z.int().min(1).max(100).default(20),
  phone: z.string().min(1).max(11).optional(),
  nickname: z.string().min(1).max(50).optional(),
});

export const GET = routeHelper.createRouteHandler(async (request: Request) => {
  routeHelper.verifyAccessTokenFromRequest(request);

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
