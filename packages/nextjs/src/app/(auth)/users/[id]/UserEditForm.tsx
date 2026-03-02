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
import { updateUserAction } from "@/shared/server/action";
import { useForm } from "@tanstack/react-form";
import { useMutation } from "@tanstack/react-query";
import { RotateCcw, Save } from "lucide-react";
import React from "react";
import { toast } from "sonner";
import { z } from "zod";

type FormValues = z.infer<typeof formSchema>;

const formSchema = z.object({
  id: z.number(),
  status: z.boolean(),
  phone: z.string().length(11),
  nickname: z.string().max(20).nullable(),
  real_name: z.string().max(20).nullable(),
  balance: z.string().refine(
    (value) => {
      return /^\d+(\.\d{1,2})?$/.test(value);
    },
    {
      message: "余额必须是一个有效的金额，最多两位小数",
    },
  ),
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
  const statusId = React.useId();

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
            <FieldLegend>编辑用户</FieldLegend>
            <FieldDescription>
              编辑用户信息，更新后将立即生效。
            </FieldDescription>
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
              <form.Field name="balance">
                {(field) => {
                  const isInvalid =
                    field.state.meta.isTouched && !field.state.meta.isValid;

                  return (
                    <Field data-invalid={isInvalid}>
                      <FieldLabel>余额</FieldLabel>
                      <Input
                        value={field.state.value}
                        onChange={(e) => field.handleChange(e.target.value)}
                        onBlur={field.handleBlur}
                        autoComplete="off"
                        placeholder="请输入余额"
                        aria-invalid={isInvalid}
                      />
                      <FieldDescription>
                        余额将显示在发票和邮件中。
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
          <Button type="submit" form={formId}>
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
