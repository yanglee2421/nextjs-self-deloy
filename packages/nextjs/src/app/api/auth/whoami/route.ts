import { RouteHelper } from "@/shared/server";

const { userHelper } = RouteHelper.instance;

export const POST = RouteHelper.instance.createHandler(
  async (helper, request: Request) => {
    const authorizationHeader =
      RouteHelper.getAuthorizationFromRequest(request);
    const token =
      helper.jwtHelper.authorizationHeaderToToken(authorizationHeader);
    const { userId } = helper.jwtHelper.verifyAccessJwt(token);
    const user = await userHelper.getUserById(userId);

    return user;
  },
);
