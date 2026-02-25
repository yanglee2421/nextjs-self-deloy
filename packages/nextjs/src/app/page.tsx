import { DashboardLayout } from "@/components/DashboardLayout";
import { AuthGuard } from "@/components/AuthGuard";
import { redirect } from "next/navigation";
import { LoginOut } from "./LoginOut";

const NavigateToLogin = () => {
  return redirect("/login");
};

export default async function Home() {
  return (
    <AuthGuard fallback={<NavigateToLogin />}>
      <DashboardLayout>
        <div>{JSON.stringify({ user: "" })}</div>
        <LoginOut />
      </DashboardLayout>
    </AuthGuard>
  );
}
