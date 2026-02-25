import { register } from "@/actions/auth";
import { GuestGuard } from "@/components/GuestGuard";
import { GuestLayout } from "@/components/GuestLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { revalidatePath } from "next/cache";
import Link from "next/link";
import { redirect } from "next/navigation";
import React from "react";

const Divider = (props: React.PropsWithChildren) => {
  return (
    <div className="relative flex items-center justify-center gap-3">
      <div className="flex-1 border-t"></div>
      {props.children}
      <div className="flex-1 border-t"></div>
    </div>
  );
};

const SignupPage = () => {
  return (
    <GuestGuard>
      <GuestLayout>
        <div className="flex h-full flex-col items-center justify-center">
          <form
            action={async (formData) => {
              "use server";

              const phone = formData.get("phone") as string;
              const password = formData.get("password") as string;
              await register(phone, password);

              revalidatePath("/");
              redirect("/");
            }}
            className="flex w-full flex-col gap-3"
          >
            <h1 className="text-foreground text-2xl">Sign Up</h1>
            <p className="text-muted-foreground text-sm">
              Enter your phone number and password to create an account.
            </p>
            <Input type="text" name="phone" placeholder="Phone" />
            <Input type="password" name="password" placeholder="Password" />
            <Button type="submit">Sign Up</Button>
            <Divider>或</Divider>
            <Button type="button" variant={"secondary"} asChild>
              <Link href="/login">Login</Link>
            </Button>
          </form>
        </div>
      </GuestLayout>
    </GuestGuard>
  );
};

export default SignupPage;
