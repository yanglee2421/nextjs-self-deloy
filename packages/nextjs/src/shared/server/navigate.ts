import { redirect } from "next/navigation";

export class NavigateHelper {
  static navigateToLogin(): never {
    throw redirect("/login");
  }
  static navigateToHome(): never {
    throw redirect("/");
  }
}
