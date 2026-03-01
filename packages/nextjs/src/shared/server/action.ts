"use server";
import { revalidatePath } from "next/cache";
import { RouteHelper } from "@/shared/server";

const { authHelper, sessionHelper, userHelper } = RouteHelper.instance;

export const logoutAction = async () => {
  await sessionHelper.verifySession();
  await sessionHelper.closeSession();
  revalidatePath("/", "layout");
};

export const loginAction = async (phone: string, password: string) => {
  const user = await authHelper.login(phone, password);

  await sessionHelper.openSession(user.id);
  revalidatePath("/", "layout");
};

export const signupAction = async (phone: string, password: string) => {
  const [user] = await authHelper.register(phone, password);

  if (!user) {
    throw new Error("Failed to create user");
  }

  await sessionHelper.openSession(user.id);
  revalidatePath("/", "layout");
};

export const getUsersAction = async (
  ...args: Parameters<typeof userHelper.getUsers>
) => {
  await sessionHelper.verifySession();
  const result = await userHelper.getUsers(...args);

  return result;
};

export const createUserAction = async (
  ...args: Parameters<typeof userHelper.createUser>
) => {
  await sessionHelper.verifySession();
  const result = await userHelper.createUser(...args);

  revalidatePath("/(auth)/users", "layout");

  return result;
};

export const deleteUserAction = async (id: number) => {
  await sessionHelper.verifySession();
  const result = await userHelper.deleteUser(id);

  revalidatePath("/(auth)/users", "layout");

  return result;
};

export const updateUserAction = async (
  ...args: Parameters<typeof userHelper.updateUser>
) => {
  await sessionHelper.verifySession();
  const result = await userHelper.updateUser(...args);

  revalidatePath("/(auth)/users", "layout");

  return result;
};
