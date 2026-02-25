import { GuestLayout } from "@/components/layout/guest";
import { SignupForm } from "./SignupForm";

export default function SignupPage() {
  return (
    <GuestLayout>
      <div className="flex h-full flex-col items-center justify-center">
        <SignupForm />
      </div>
    </GuestLayout>
  );
}
