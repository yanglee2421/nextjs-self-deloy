"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { useForm } from "@tanstack/react-form";
import React from "react";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { useLocalStore } from "@/hooks/useLocalStore";

type FormValues = z.infer<typeof formSchema>;

const formSchema = z.object({
  phone: z.string().min(1, "Phone is required"),
  password: z.string().min(1, "Password is required"),
});

const Divider = (props: React.PropsWithChildren) => {
  return (
    <div className="relative flex items-center justify-center gap-3">
      <div className="flex-1 border-t"></div>
      {props.children}
      <div className="flex-1 border-t"></div>
    </div>
  );
};

export const LoginForm = () => {
  const login = useMutation({
    mutationFn: async (values: FormValues) => {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      });

      if (!res.ok) {
        throw new Error("Login failed");
      }

      const data = await res.json();

      return data;
    },
  });

  const form = useForm({
    defaultValues: {
      phone: "",
      password: "",
    },
    validators: {
      onChange: formSchema,
    },
    onSubmit: async ({ value }) => {
      const { token } = await login.mutateAsync(value);
      useLocalStore.setState((draft) => {
        draft.token = token;
      });
    },
  });

  return (
    <form
      onSubmit={(e) => {
        e.stopPropagation();
        e.preventDefault();

        form.handleSubmit();
      }}
      onReset={() => {
        form.reset();
      }}
      className="flex w-full flex-col gap-3"
    >
      <h1 className="text-foreground text-2xl">登录</h1>
      <p className="text-muted-foreground text-sm">
        输入您的手机号和密码以登录。
      </p>
      <form.Field name="phone">
        {(field) => (
          <Input
            value={field.state.value}
            onChange={(e) => field.handleChange(e.target.value)}
            onBlur={field.handleBlur}
            type="text"
            name="phone"
            placeholder="Phone"
          />
        )}
      </form.Field>
      <form.Field name="password">
        {(field) => (
          <Input
            value={field.state.value}
            onChange={(e) => field.handleChange(e.target.value)}
            onBlur={field.handleBlur}
            type="password"
            name="password"
            placeholder="Password"
          />
        )}
      </form.Field>
      <form.Subscribe selector={(store) => store.canSubmit}>
        {(canSubmit) => (
          <Button type="submit" disabled={!canSubmit}>
            登录
          </Button>
        )}
      </form.Subscribe>
      <Divider>或</Divider>
      <Button type="button" variant={"secondary"} asChild>
        <Link href="/signup">注册</Link>
      </Button>
    </form>
  );
};
