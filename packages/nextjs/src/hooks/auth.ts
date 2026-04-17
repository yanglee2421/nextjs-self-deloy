import type { SignupValues } from "@/shared/instances/schema";
import { signupAction } from "@/shared/server/action";
import { useMutation } from "@tanstack/react-query";

export const useLogin = () => {};
export const useLogout = () => {};
export const useSignup = () => {
  return useMutation({
    mutationFn: async (values: SignupValues) => {
      return signupAction(values.phone, values.password);
    },
  });
};
export const useAuth = () => {};
