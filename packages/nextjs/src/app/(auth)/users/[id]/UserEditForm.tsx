"use client";
import { z } from "zod";
import { useForm } from "@tanstack/react-form";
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
import React from "react";
import { Button } from "@/components/ui/button";
import { updateUserAction } from "@/shared/server/action";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";

type FormValues = z.infer<typeof formSchema>;

const formSchema = z.object({
  id: z.number(),
  status: z.boolean(),
  phone: z.string().length(11),
  nickname: z.string().max(255).nullable(),
  real_name: z.string().max(255).nullable(),
  balance: z.string(),
});

type UserEditFormProps = {
  defaultValues: {
    id: number;
    status: boolean;
    phone: string;
    nickname: string | null;
    real_name: string | null;
    balance: string;
  };
  id: number;
};

export const UserEditForm = (props: UserEditFormProps) => {
  const formId = React.useId();

  const mutation = useMutation({
    mutationFn: async (value: FormValues) => {
      const result = await updateUserAction(props.id, {
        phone: value.phone,
        real_name: value.real_name || void 0,
        nickname: value.nickname || void 0,
        status: value.status,
      });

      return result;
    },
  });

  const form = useForm({
    defaultValues: props.defaultValues,
    validators: {
      onChange: formSchema,
    },
    onSubmit: async ({ value }) => {
      await mutation.mutateAsync(value, {
        onError(error) {
          toast.error(error.message);
        },
        onSuccess() {
          toast.success("更新成功");
        },
      });
    },
  });

  return (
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
        <FieldLegend>Profile</FieldLegend>
        <FieldDescription>
          This appears on invoices and emails.
        </FieldDescription>
        <FieldGroup>
          <form.Field name="phone">
            {(field) => {
              const isInvalid =
                field.state.meta.isTouched && !field.state.meta.isValid;

              return (
                <Field data-invalid={isInvalid}>
                  <FieldLabel htmlFor="phone">手机号</FieldLabel>
                  <Input
                    value={field.state.value}
                    onChange={(e) => field.handleChange(e.target.value)}
                    onBlur={field.handleBlur}
                    id="phone"
                    autoComplete="off"
                    placeholder="请输入手机号"
                  />
                  <FieldDescription>
                    This appears on invoices and emails.
                  </FieldDescription>
                  {isInvalid && <FieldError errors={field.state.meta.errors} />}
                </Field>
              );
            }}
          </form.Field>
          <form.Field name="balance">
            {(field) => {
              const isInvalid =
                field.state.meta.isTouched && !field.state.meta.isValid;

              return (
                <Field data-invalid={isInvalid}>
                  <FieldLabel htmlFor="balance">余额</FieldLabel>
                  <Input
                    value={field.state.value}
                    onChange={(e) => field.handleChange(e.target.value)}
                    onBlur={field.handleBlur}
                    id="balance"
                    autoComplete="off"
                    placeholder="请输入余额"
                  />
                  <FieldDescription>
                    余额将显示在发票和邮件中。
                  </FieldDescription>
                  {isInvalid && <FieldError errors={field.state.meta.errors} />}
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
                  <FieldLabel htmlFor="nickname">昵称</FieldLabel>
                  <Input
                    value={field.state.value || ""}
                    onChange={(e) => field.handleChange(e.target.value)}
                    onBlur={field.handleBlur}
                    id="nickname"
                    autoComplete="off"
                    placeholder="请输入昵称"
                  />
                  <FieldDescription>
                    昵称将显示在发票和邮件中。
                  </FieldDescription>
                  {isInvalid && <FieldError errors={field.state.meta.errors} />}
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
                  <FieldLabel htmlFor="real_name">真实姓名</FieldLabel>
                  <Input
                    value={field.state.value || ""}
                    onChange={(e) => field.handleChange(e.target.value)}
                    onBlur={field.handleBlur}
                    id="real_name"
                    autoComplete="off"
                    placeholder="请输入真实姓名"
                  />
                  <FieldDescription>
                    This appears on invoices and emails.
                  </FieldDescription>
                  {isInvalid && <FieldError errors={field.state.meta.errors} />}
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
                    id="newsletter"
                  />
                  <FieldLabel htmlFor="newsletter">是否启用</FieldLabel>
                  {isInvalid && <FieldError errors={field.state.meta.errors} />}
                </Field>
              );
            }}
          </form.Field>
          <Field orientation="horizontal">
            <Button type="submit" form={formId}>
              保存更改
            </Button>
            <Button variant="outline" type="reset" form={formId}>
              重置
            </Button>
          </Field>
        </FieldGroup>
      </FieldSet>
    </form>
  );
};
