import { createErrorHandler } from "@/utils/error";
import { authorizeHeaderToJwt, verifyJwt } from "@/lib/jwt";
import { cookies } from "next/headers";

export const POST = createErrorHandler(async (request: Request) => {
  const authorization = request.headers.get("authorization");
  const cookieStore = await cookies();
  const tokenFromCookie = cookieStore.get("token")?.value;

  const token = authorization
    ? authorizeHeaderToJwt(authorization)
    : tokenFromCookie;

  if (!token) {
    return new Response("Unauthorized", { status: 401 });
  }

  const result = await verifyJwt(token);

  return Response.json(result, { status: 200 });
});
