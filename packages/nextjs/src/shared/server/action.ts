"use server";
import { revalidatePath } from "next/cache";
import { login, register } from "./auth";
import { cookies } from "next/headers";
import { createUser, deleteUser, getUsers, updateUser } from "./user";
import {
  createSession,
  deleteSession,
  verifySessionFromCookie,
} from "./sesson";

export const logoutAction = async () => {
  const session = await verifySessionFromCookie();
  const cookieStore = await cookies();

  cookieStore.delete("sessionId");
  await deleteSession(session.id);

  revalidatePath("/", "layout");
};

export const loginAction = async (phone: string, password: string) => {
  const user = await login(phone, password);
  const cookieStore = await cookies();
  const [session] = await createSession(user.id);

  if (!session) {
    throw new Error("Failed to create session");
  }

  cookieStore.set("sessionId", session.id, {
    sameSite: "strict",
    expires: new Date(session.expires_at),
  });
  revalidatePath("/", "layout");
};

export const signupAction = async (phone: string, password: string) => {
  const [user] = await register(phone, password);
  const cookieStore = await cookies();

  if (!user) {
    throw new Error("Failed to create user");
  }

  const [session] = await createSession(user.id);

  if (!session) {
    throw new Error("Failed to create session");
  }

  cookieStore.set("sessionId", session.id);
  revalidatePath("/", "layout");
};

export const getUsersAction = async (...args: Parameters<typeof getUsers>) => {
  await verifySessionFromCookie();
  const result = await getUsers(...args);

  return result;
};

export const createUserAction = async (
  ...args: Parameters<typeof createUser>
) => {
  await verifySessionFromCookie();
  const result = await createUser(...args);

  revalidatePath("/(auth)/users", "layout");

  return result;
};

export const deleteUserAction = async (id: number) => {
  await verifySessionFromCookie();
  const result = await deleteUser(id);

  revalidatePath("/(auth)/users", "layout");
  return result;
};

export const updateUserAction = async (
  ...args: Parameters<typeof updateUser>
) => {
  await verifySessionFromCookie();
  const result = await updateUser(...args);

  revalidatePath("/(auth)/users", "layout");

  return result;
};
