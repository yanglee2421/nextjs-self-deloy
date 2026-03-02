"use client";
import { SpinnerWrapper } from "@/components/SpinnerWrapper";
import { Button } from "@/components/ui/button";
import { CardContent, CardFooter } from "@/components/ui/card";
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
import { Switch } from "@/components/ui/switch";
import { createUserAction } from "@/shared/server/action";
import { useForm } from "@tanstack/react-form";
import { useMutation } from "@tanstack/react-query";
import { RotateCcw, Save } from "lucide-react";
import React from "react";
import { toast } from "sonner";
import { z } from "zod";
import { zhCN } from "zod/locales";

z.config(zhCN());

type FormValues = z.infer<typeof formSchema>;

const formSchema = z
  .object({
    status: z.boolean(),
    phone: z.string().length(11),
    nickname: z.string().max(16),
    real_name: z.string().max(20),
    password: z.string().min(6),
    confirm_password: z.string().min(6),
  })
  .refine((data) => data.password === data.confirm_password, {
    message: "两次输入的密码不一致",
    path: ["confirm_password"],
  });

export const UserAddForm = () => {
  const formId = React.useId();
  const statusId = React.useId();

  const mutation = useMutation({
    mutationFn: async (value: FormValues) => {
      const result = await createUserAction({
        phone: value.phone,
        real_name: value.real_name || void 0,
        nickname: value.nickname || void 0,
        status: value.status,
        password: value.password,
      });
      return result;
    },
  });

  const form = useForm({
    defaultValues: {
      status: true,
      phone: "",
      nickname: "",
      real_name: "",
      password: "",
      confirm_password: "",
    },
    validators: {
      onChange: formSchema,
    },
    onSubmit: async ({ value }) => {
      await mutation.mutateAsync(value, {
        onError(error) {
          toast.error(error.message);
        },
        onSuccess() {
          toast.success("新增用户成功");
        },
      });
    },
  });

  return (
    <>
      <CardContent>
        <form
          id={formId}
          onSubmit={(e) => {
            e.preventDefault();
            e.stopPropagation();
            form.handleSubmit();
          }}
          onReset={() => {
            form.reset();
          }}
        >
          <FieldSet>
            <FieldLegend>新增用户</FieldLegend>
            <FieldDescription>新增用户</FieldDescription>
            <FieldGroup>
              <form.Field name="phone">
                {(field) => {
                  const isInvalid =
                    field.state.meta.isTouched && !field.state.meta.isValid;

                  return (
                    <Field data-invalid={isInvalid}>
                      <FieldLabel>手机号</FieldLabel>
                      <Input
                        value={field.state.value}
                        onChange={(e) => field.handleChange(e.target.value)}
                        onBlur={field.handleBlur}
                        autoComplete="off"
                        placeholder="请输入手机号"
                        aria-invalid={isInvalid}
                      />
                      <FieldDescription>请输入用户的手机号。</FieldDescription>
                      {isInvalid && (
                        <FieldError errors={field.state.meta.errors} />
                      )}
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
                      <FieldLabel>密码</FieldLabel>
                      <Input
                        value={field.state.value}
                        onChange={(e) => field.handleChange(e.target.value)}
                        onBlur={field.handleBlur}
                        autoComplete="off"
                        placeholder="请输入密码"
                        type="password"
                        aria-invalid={isInvalid}
                      />
                      <FieldDescription>请输入用户的密码。</FieldDescription>
                      {isInvalid && (
                        <FieldError errors={field.state.meta.errors} />
                      )}
                    </Field>
                  );
                }}
              </form.Field>
              <form.Field name="confirm_password">
                {(field) => {
                  const isInvalid =
                    field.state.meta.isTouched && !field.state.meta.isValid;

                  return (
                    <Field data-invalid={isInvalid}>
                      <FieldLabel>确认密码</FieldLabel>
                      <Input
                        value={field.state.value}
                        onChange={(e) => field.handleChange(e.target.value)}
                        onBlur={field.handleBlur}
                        autoComplete="off"
                        placeholder="请再次输入以确认密码"
                        type="password"
                        aria-invalid={isInvalid}
                      />
                      <FieldDescription>
                        请再次输入密码以确认两次输入一致。
                      </FieldDescription>
                      {isInvalid && (
                        <FieldError errors={field.state.meta.errors} />
                      )}
                    </Field>
                  );
                }}
              </form.Field>
              <form.Field name="nickname">
                {(field) => {
                  const isInvalid =
                    field.state.meta.isTouched && !field.state.meta.isValid;

                  return (
                    <Field data-invalid={isInvalid}>
                      <FieldLabel>昵称</FieldLabel>
                      <Input
                        value={field.state.value || ""}
                        onChange={(e) => field.handleChange(e.target.value)}
                        onBlur={field.handleBlur}
                        autoComplete="off"
                        placeholder="请输入昵称"
                        aria-invalid={isInvalid}
                      />
                      <FieldDescription>
                        昵称用于在系统中显示。
                      </FieldDescription>
                      {isInvalid && (
                        <FieldError errors={field.state.meta.errors} />
                      )}
                    </Field>
                  );
                }}
              </form.Field>
              <form.Field name="real_name">
                {(field) => {
                  const isInvalid =
                    field.state.meta.isTouched && !field.state.meta.isValid;

                  return (
                    <Field data-invalid={isInvalid}>
                      <FieldLabel>真实姓名</FieldLabel>
                      <Input
                        value={field.state.value || ""}
                        onChange={(e) => field.handleChange(e.target.value)}
                        onBlur={field.handleBlur}
                        autoComplete="off"
                        placeholder="请输入真实姓名"
                        aria-invalid={isInvalid}
                      />
                      <FieldDescription>
                        实名认证需要使用真实姓名，确保用户身份的真实性。
                      </FieldDescription>
                      {isInvalid && (
                        <FieldError errors={field.state.meta.errors} />
                      )}
                    </Field>
                  );
                }}
              </form.Field>
              <form.Field name="status">
                {(field) => {
                  const isInvalid =
                    field.state.meta.isTouched && !field.state.meta.isValid;

                  return (
                    <Field orientation="horizontal">
                      <Switch
                        checked={field.state.value}
                        onCheckedChange={field.handleChange}
                        onBlur={field.handleBlur}
                        id={statusId}
                      />
                      <FieldLabel htmlFor={statusId}>是否启用</FieldLabel>
                      {isInvalid && (
                        <FieldError errors={field.state.meta.errors} />
                      )}
                    </Field>
                  );
                }}
              </form.Field>
            </FieldGroup>
          </FieldSet>
        </form>
      </CardContent>
      <CardFooter>
        <div className="flex w-full flex-col flex-wrap items-stretch gap-3 sm:flex-row">
          <Button type="submit" form={formId} disabled={mutation.isPending}>
            <SpinnerWrapper isLoading={mutation.isPending}>
              <Save />
            </SpinnerWrapper>
            保存更改
          </Button>
          <Button variant="outline" type="reset" form={formId}>
            <RotateCcw />
            重置
          </Button>
        </div>
      </CardFooter>
    </>
  );
};
