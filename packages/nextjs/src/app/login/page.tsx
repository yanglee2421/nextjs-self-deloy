import { login } from "@/actions/auth";
import { GuestGuard } from "@/components/GuestGuard";
import { GuestLayout } from "@/components/GuestLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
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

const LoginPage = async () => {
  return (
    <GuestGuard>
      <GuestLayout>
        <div className="flex h-full flex-col items-center justify-center">
          <form
            action={async (formData) => {
              "use server";

              const phone = formData.get("phone") as string;
              const password = formData.get("password") as string;
              const { token } = await login(phone, password);
              const cookie = await cookies();
              cookie.set("token", token);

              revalidatePath("/");
              redirect("/");
            }}
            className="flex w-full flex-col gap-3"
          >
            <h1 className="text-foreground text-2xl">Login</h1>
            <p className="text-muted-foreground text-sm">
              Enter your phone number and password to sign in.
            </p>
            <Input type="text" name="phone" placeholder="Phone" />
            <Input type="password" name="password" placeholder="Password" />
            <Button type="submit">Login</Button>
            <Divider>或</Divider>
            <Button type="button" variant={"secondary"} asChild>
              <Link href="/signup">Sign Up</Link>
            </Button>
          </form>
        </div>
      </GuestLayout>
    </GuestGuard>
  );
};

export default LoginPage;
