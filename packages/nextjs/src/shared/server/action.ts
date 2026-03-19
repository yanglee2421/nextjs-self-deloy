"use server";
import { serviceContainer } from "@/shared/instances/service";
import { revalidatePath } from "next/cache";

const {
  auth: authService,
  session,
  user,
  cabinet,
  socket,
  order,
  paymentRecord,
  feedback,
} = serviceContainer;

export const logoutAction = async () => {
  await session.cookieVerifySession();
  await session.cookieCloseSession();
  revalidatePath("/", "layout");
};

export const loginAction = async (phone: string, password: string) => {
  const user = await authService.login(phone, password);

  await session.cookieOpenSession(user.id);
  revalidatePath("/", "layout");
};

export const signupAction = async (phone: string, password: string) => {
  const [user] = await authService.register(phone, password);

  if (!user) {
    throw new Error("Failed to create user");
  }

  await session.cookieOpenSession(user.id);
  revalidatePath("/", "layout");
};

export const getUsersAction = async (...args: Parameters<typeof user.readList>) => {
  await session.cookieVerifySession();
  const result = await user.readList(...args);

  return result;
};

export const createUserAction = async (...args: Parameters<typeof user.create>) => {
  await session.cookieVerifySession();
  const result = await user.create(...args);

  revalidatePath("/(auth)/users", "layout");

  return result;
};

export const deleteUserAction = async (id: number) => {
  await session.cookieVerifySession();
  const result = await user.delete(id);

  revalidatePath("/(auth)/users", "layout");

  return result;
};

export const updateUserAction = async (...args: Parameters<typeof user.update>) => {
  await session.cookieVerifySession();
  const result = await user.update(...args);

  revalidatePath("/(auth)/users", "layout");

  return result;
};

export const readCabinetList = async (...args: Parameters<typeof cabinet.readList>) => {
  await session.cookieVerifySession();
  const result = await cabinet.readList(...args);

  revalidatePath("/(auth)/cabinets", "layout");

  return result;
};

export const readSocketList = async (...args: Parameters<typeof socket.readList>) => {
  await session.cookieVerifySession();
  const result = await socket.readList(...args);

  revalidatePath("/(auth)/cabinets", "layout");

  return result;
};

export const deleteSocketAction = async (id: number) => {
  await session.cookieVerifySession();
  const result = await socket.delete(id);

  revalidatePath("/(auth)/cabinets", "layout");

  return result;
};

export const readOrderList = async (...args: Parameters<typeof order.readList>) => {
  await session.cookieVerifySession();
  const result = await order.readList(...args);

  revalidatePath("/(auth)/orders", "layout");

  return result;
};

export const readPaymentRecordList = async (...args: Parameters<typeof paymentRecord.readList>) => {
  await session.cookieVerifySession();
  const result = await paymentRecord.readList(...args);

  revalidatePath("/(auth)/payment-records", "layout");

  return result;
};

export const readFeedbackList = async (...args: Parameters<typeof feedback.readList>) => {
  await session.cookieVerifySession();
  const result = await feedback.readList(...args);

  revalidatePath("/(auth)/feedbacks", "layout");

  return result;
};
