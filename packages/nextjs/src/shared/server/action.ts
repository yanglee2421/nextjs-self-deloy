"use server";
import { RouteHelper } from "@/shared/server";
import { revalidatePath } from "next/cache";

const {
  authService,
  cookieSessionService,
  userService,
  cabinetService,
  socketService,
  orderService,
  paymentRecordService,
} = RouteHelper.instance;

export const logoutAction = async () => {
  await cookieSessionService.verifySession();
  await cookieSessionService.closeSession();
  revalidatePath("/", "layout");
};

export const loginAction = async (phone: string, password: string) => {
  const user = await authService.login(phone, password);

  await cookieSessionService.openSession(user.id);
  revalidatePath("/", "layout");
};

export const signupAction = async (phone: string, password: string) => {
  const [user] = await authService.register(phone, password);

  if (!user) {
    throw new Error("Failed to create user");
  }

  await cookieSessionService.openSession(user.id);
  revalidatePath("/", "layout");
};

export const getUsersAction = async (
  ...args: Parameters<typeof userService.getUsers>
) => {
  await cookieSessionService.verifySession();
  const result = await userService.getUsers(...args);

  return result;
};

export const createUserAction = async (
  ...args: Parameters<typeof userService.createUser>
) => {
  await cookieSessionService.verifySession();
  const result = await userService.createUser(...args);

  revalidatePath("/(auth)/users", "layout");

  return result;
};

export const deleteUserAction = async (id: number) => {
  await cookieSessionService.verifySession();
  const result = await userService.deleteUser(id);

  revalidatePath("/(auth)/users", "layout");

  return result;
};

export const updateUserAction = async (
  ...args: Parameters<typeof userService.updateUser>
) => {
  await cookieSessionService.verifySession();
  const result = await userService.updateUser(...args);

  revalidatePath("/(auth)/users", "layout");

  return result;
};

export const readCabinetList = async (
  ...args: Parameters<typeof cabinetService.readList>
) => {
  await cookieSessionService.verifySession();
  const result = await cabinetService.readList(...args);

  revalidatePath("/(auth)/cabinets", "layout");

  return result;
};

export const readSocketList = async (
  ...args: Parameters<typeof socketService.readList>
) => {
  await cookieSessionService.verifySession();
  const result = await socketService.readList(...args);

  revalidatePath("/(auth)/cabinets", "layout");

  return result;
};

export const deleteSocketAction = async (id: number) => {
  await cookieSessionService.verifySession();
  const result = await socketService.delete(id);

  revalidatePath("/(auth)/cabinets", "layout");

  return result;
};

export const readOrderList = async (
  ...args: Parameters<typeof orderService.readList>
) => {
  await cookieSessionService.verifySession();
  const result = await orderService.readList(...args);

  revalidatePath("/(auth)/orders", "layout");

  return result;
};

export const readPaymentRecordList = async (
  ...args: Parameters<typeof paymentRecordService.readList>
) => {
  await cookieSessionService.verifySession();
  const result = await paymentRecordService.readList(...args);

  revalidatePath("/(auth)/payment-records", "layout");

  return result;
};

export const readFeedbackList = async (
  ...args: Parameters<typeof RouteHelper.instance.feedbackService.readList>
) => {
  await cookieSessionService.verifySession();
  const result = await RouteHelper.instance.feedbackService.readList(...args);

  revalidatePath("/(auth)/feedbacks", "layout");

  return result;
};
