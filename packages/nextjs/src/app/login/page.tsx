import { GuestLayout } from "@/components/GuestLayout";
import { LoginForm } from "./LoginForm";

const LoginPage = async () => {
  return (
    <GuestLayout>
      <div className="flex h-full flex-col items-center justify-center">
        <LoginForm />
      </div>
    </GuestLayout>
  );
};

export default LoginPage;
