import { RouteHelper } from "@/shared/server";
import { z } from "zod";

const getUsersSchema = z.object({
  pageIndex: z.int().min(0).default(0),
  pageSize: z.int().min(1).max(100).default(20),
  phone: z.string().min(1).max(11).optional(),
  nickname: z.string().min(1).max(50).optional(),
});

export const GET = RouteHelper.instance.createHandler(
  async (container, request: Request) => {
    const authorizationHeader =
      RouteHelper.getAuthorizationFromRequest(request);
    const token =
      container.jwtService.authorizationHeaderToToken(authorizationHeader);
    container.jwtService.verifyAccessJwt(token);

    const body = await request.json();
    const params = getUsersSchema.parse(body);
    const { pageIndex, pageSize, phone } = params;

    const { rows, total } = await container.userService.readList({
      pageIndex,
      pageSize,
      phone,
    });

    return { rows, total };
  },
);
