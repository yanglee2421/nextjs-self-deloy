import { notFound, redirect } from "next/navigation";

export class NavigateService {
  static navigateToLogin(): never {
    throw redirect("/login");
  }
  static navigateToHome(): never {
    throw redirect("/");
  }
  static notFound(): never {
    throw notFound();
  }
}

export { NavigateService as NavigateHelper };
