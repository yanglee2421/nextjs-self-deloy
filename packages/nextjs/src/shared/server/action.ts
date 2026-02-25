"use server";
import { revalidatePath } from "next/cache";
import { login, register } from "./auth";
import { cookies } from "next/headers";

export const logoutAction = async () => {
  const cookieStore = await cookies();

  cookieStore.delete("token");
  revalidatePath("/", "layout");
};

export const loginAction = async (phone: string, password: string) => {
  const result = await login(phone, password);
  const cookieStore = await cookies();

  cookieStore.set("token", result.token);
  revalidatePath("/", "layout");
};

export const signupAction = async (phone: string, password: string) => {
  const result = await register(phone, password);
  const cookieStore = await cookies();

  cookieStore.set("token", result.token);
  revalidatePath("/", "layout");
};
