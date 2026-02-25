"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { useForm } from "@tanstack/react-form";
import React from "react";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { useLocalStore } from "@/hooks/useLocalStore";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import { zhCN } from "zod/locales";
import { toast } from "sonner";

z.config(zhCN());

type FormValues = z.infer<typeof formSchema>;

const formSchema = z.object({
  phone: z.string().length(11),
  password: z.string().min(6),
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

export const SignupForm = () => {
  const signup = useMutation({
    mutationFn: async (values: FormValues) => {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      });

      if (!res.ok) {
        const { error } = await res.json();
        throw new Error(error);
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
      const { token } = await signup.mutateAsync(value, {
        onError(error) {
          toast.error(error.message);
        },
      });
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
      <FieldSet>
        <FieldLegend>注册</FieldLegend>
        <FieldDescription>输入您的手机号和密码以注册。</FieldDescription>
        <FieldGroup>
          <form.Field name="phone">
            {(field) => {
              const isInvalid =
                field.state.meta.isTouched && !field.state.meta.isValid;

              return (
                <Field data-invalid={isInvalid}>
                  <FieldLabel htmlFor="name">手机号</FieldLabel>
                  <Input
                    value={field.state.value}
                    onChange={(e) => field.handleChange(e.target.value)}
                    onBlur={field.handleBlur}
                    type="text"
                    name="phone"
                    placeholder="请输入手机号"
                    aria-invalid={isInvalid}
                  />
                  <FieldDescription>请输入您的手机号。</FieldDescription>
                  {isInvalid && <FieldError errors={field.state.meta.errors} />}
                </Field>
              );
            }}
          </form.Field>
          <form.Field name="password">
            {(field) => {
              const isInvalid =
                field.state.meta.isTouched && !field.state.meta.isValid;

              return (
                <Field data-invalid={isInvalid}>
                  <FieldLabel htmlFor="password">密码</FieldLabel>
                  <Input
                    value={field.state.value}
                    onChange={(e) => field.handleChange(e.target.value)}
                    onBlur={field.handleBlur}
                    type="password"
                    name="password"
                    placeholder="请输入密码"
                    aria-invalid={isInvalid}
                  />
                  <FieldDescription>请输入您的密码。</FieldDescription>
                  {isInvalid && <FieldError errors={field.state.meta.errors} />}
                </Field>
              );
            }}
          </form.Field>
          <Field>
            <form.Subscribe selector={(store) => store.canSubmit}>
              {(canSubmit) => (
                <Button type="submit" disabled={!canSubmit}>
                  注册
                </Button>
              )}
            </form.Subscribe>
            <Divider>或</Divider>
            <Button type="button" variant={"secondary"} asChild>
              <Link href="/login">登录</Link>
            </Button>
          </Field>
        </FieldGroup>
      </FieldSet>
    </form>
  );
};
