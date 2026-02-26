"use server";
import { revalidatePath } from "next/cache";
import { login, register } from "./auth";
import { cookies } from "next/headers";
import { createUser, deleteUser, getUsers, updateUser } from "./user";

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

export const getUsersAction = async (...args: Parameters<typeof getUsers>) => {
  const result = await getUsers(...args);

  return result;
};

export const createUserAction = async (
  ...args: Parameters<typeof createUser>
) => {
  const result = await createUser(...args);

  revalidatePath("/(auth)/users", "layout");

  return result;
};

export const deleteUserAction = async (id: number) => {
  const result = await deleteUser(id);

  revalidatePath("/(auth)/users", "layout");
  return result;
};

export const updateUserAction = async (
  ...args: Parameters<typeof updateUser>
) => {
  const result = await updateUser(...args);

  revalidatePath("/(auth)/users", "layout");

  return result;
};
