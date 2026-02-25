import { GuestLayout } from "@/components/GuestLayout";
import React from "react";
import { SignupForm } from "./SignupForm";

const SignupPage = () => {
  return (
    <GuestLayout>
      <div className="flex h-full flex-col items-center justify-center">
        <SignupForm />
      </div>
    </GuestLayout>
  );
};

export default SignupPage;
