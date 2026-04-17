"use client";
import { Divider } from "@/components/divider";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { signupAction } from "@/shared/server/action";
import { useForm } from "@tanstack/react-form";
import { useMutation } from "@tanstack/react-query";
import Link from "next/link";
import { toast } from "sonner";
import { z } from "zod";
import { zhCN } from "zod/locales";

z.config(zhCN());

type FormValues = z.infer<typeof formSchema>;

const formSchema = z
  .object({
    phone: z.string().length(11),
    password: z.string().min(6),
    confirmPassword: z.string().min(6),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "两次输入的密码不一致",
    path: ["confirmPassword"],
  });

export const SignupForm = () => {
  const signup = useMutation({
    mutationFn: async (values: FormValues) => {
      const data = await signupAction(values.phone, values.password);

      return data;
    },
  });

  const form = useForm({
    defaultValues: {
      phone: "",
      password: "",
      confirmPassword: "",
    },
    validators: {
      onChange: formSchema,
    },
    onSubmit: async ({ value }) => {
      await signup.mutateAsync(value, {
        onError(error) {
          toast.error(error.message);
        },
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
        <FieldLegend>注册账号</FieldLegend>
        <FieldDescription>输入您的手机号和密码以注册🔒</FieldDescription>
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
          <form.Field name="confirmPassword">
            {(field) => {
              const isInvalid =
                field.state.meta.isTouched && !field.state.meta.isValid;

              return (
                <Field data-invalid={isInvalid}>
                  <FieldLabel htmlFor="confirmPassword">确认密码</FieldLabel>
                  <Input
                    value={field.state.value}
                    onChange={(e) => field.handleChange(e.target.value)}
                    onBlur={field.handleBlur}
                    type="password"
                    name="confirmPassword"
                    placeholder="请再次输入密码"
                    aria-invalid={isInvalid}
                  />
                  <FieldDescription>请再次输入您的密码。</FieldDescription>
                  {isInvalid && <FieldError errors={field.state.meta.errors} />}
                </Field>
              );
            }}
          </form.Field>
          <Field>
            <form.Subscribe
              selector={(store) => [store.canSubmit, store.isSubmitting]}
            >
              {([canSubmit, isSubmitting]) => (
                <Button type="submit" disabled={!canSubmit}>
                  {isSubmitting && <Spinner />}
                  注册
                </Button>
              )}
            </form.Subscribe>
            <Divider>
              <span className="text-muted-foreground text-sm">已有账号？</span>
            </Divider>
            <Button type="button" variant={"secondary"} asChild>
              <Link href="/login">登录</Link>
            </Button>
          </Field>
        </FieldGroup>
      </FieldSet>
    </form>
  );
};
