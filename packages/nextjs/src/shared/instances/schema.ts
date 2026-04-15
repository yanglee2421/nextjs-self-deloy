import z from "zod";
import { zhCN } from "zod/locales";

z.config(zhCN());

export const loginSchema = z.object({
  phone: z.string().length(11),
  password: z.string().min(6),
});

export type LoginValues = z.infer<typeof loginSchema>;

export const jwtPayload = z.object({
  userId: z.number(),
  sessionId: z.string(),
});

export type JWTPayload = z.infer<typeof jwtPayload>;
