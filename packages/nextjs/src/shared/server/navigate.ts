import { redirect } from "next/navigation";

class NavigateHelper {
  navigateToLogin(): never {
    throw redirect("/login");
  }
  navigateToHome(): never {
    throw redirect("/");
  }
}

export const navigateHelper = new NavigateHelper();
