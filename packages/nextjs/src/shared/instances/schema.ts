import z from "zod";
import { zhCN } from "zod/locales";

z.config(zhCN());

export const loginSchema = z.object({
  phone: z.string().length(11),
  password: z.string().min(8),
});

export type LoginValues = z.infer<typeof loginSchema>;

export const signupSchema = z
  .object({
    phone: z.string().length(11),
    password: z.string().min(8),
    confirmPassword: z.string().min(8),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "两次输入的密码不一致",
    path: ["confirmPassword"],
  });

export type SignupValues = z.infer<typeof signupSchema>;

export const jwtPayload = z.object({
  userId: z.number(),
  sessionId: z.string(),
});

export type JWTPayload = z.infer<typeof jwtPayload>;
