"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { useForm } from "@tanstack/react-form";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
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
import { Divider } from "@/components/divider";
import { loginAction } from "@/shared/server/action";

z.config(zhCN());

type FormValues = z.infer<typeof formSchema>;

const formSchema = z.object({
  phone: z.string().length(11),
  password: z.string().min(6),
});

export const LoginForm = () => {
  const login = useMutation({
    mutationFn: async (values: FormValues) => {
      const data = await loginAction(values.phone, values.password);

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
      await login.mutateAsync(value, {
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
        <FieldLegend>欢迎使用紫云充电</FieldLegend>
        <FieldDescription>登录您的账户以开始使用👏</FieldDescription>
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
                  登录
                </Button>
              )}
            </form.Subscribe>
            <Divider>
              <span className="text-muted-foreground text-sm">新用户？</span>
            </Divider>
            <Button type="button" variant={"secondary"} asChild>
              <Link href="/signup">注册</Link>
            </Button>
          </Field>
        </FieldGroup>
      </FieldSet>
    </form>
  );
};
