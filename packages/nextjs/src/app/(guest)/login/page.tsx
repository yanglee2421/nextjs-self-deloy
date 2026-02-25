import { GuestLayout } from "@/components/layout/guest";
import { LoginForm } from "./LoginForm";

export default function LoginPage() {
  return (
    <GuestLayout>
      <div className="flex h-full flex-col items-center justify-center">
        <LoginForm />
      </div>
    </GuestLayout>
  );
}
