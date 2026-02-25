import { z } from "zod";
import { createErrorHandler } from "@/utils/error";
import { register } from "@/actions/auth";
import { cookies } from "next/headers";

const signupSchema = z.object({
  phone: z.string().length(11, "手机号必须为11位"),
  password: z.string().min(6, "密码至少6位"),
});

export const POST = createErrorHandler(async (request: Request) => {
  const requestBody = await request.json();
  const { phone, password } = signupSchema.parse(requestBody);
  const result = await register(phone, password);
  const cookieStore = await cookies();
  cookieStore.set("token", result.token);

  return Response.json(result, { status: 200 });
});
