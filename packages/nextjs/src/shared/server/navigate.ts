import { redirect } from "next/navigation";

export class NavigateService {
  static navigateToLogin(): never {
    throw redirect("/login");
  }
  static navigateToHome(): never {
    throw redirect("/");
  }
}

export { NavigateService as NavigateHelper };
