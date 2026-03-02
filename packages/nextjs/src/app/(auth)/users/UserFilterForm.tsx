"use client";
import { SpinnerWrapper } from "@/components/SpinnerWrapper";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldContent,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useForm } from "@tanstack/react-form";
import { RotateCcw, Search } from "lucide-react";
import React from "react";
import { z } from "zod";
import { zhCN } from "zod/locales";

z.config(zhCN());

const formSchema = z.object({
  phone: z.string().max(11),
});

type FormValues = z.infer<typeof formSchema>;

type UserFilterFormProps = {
  onSubmit: (values: FormValues) => void;
  isLoading?: boolean;
};

export const UserFilterForm = (props: UserFilterFormProps) => {
  const formId = React.useId();

  const form = useForm({
    defaultValues: {
      phone: "",
    },
    validators: {
      onChange: formSchema,
    },
    onSubmit: async ({ value }) => {
      await Promise.try(props.onSubmit, value);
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
      <FieldGroup>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
          <form.Field name="phone">
            {(field) => {
              const isInvalid =
                field.state.meta.isTouched && !field.state.meta.isValid;

              return (
                <Field orientation={"responsive"} data-invalid={isInvalid}>
                  <FieldContent>
                    <FieldLabel>手机号</FieldLabel>
                    <Input
                      value={field.state.value}
                      onChange={(e) => field.handleChange(e.target.value)}
                      onBlur={field.handleBlur}
                      placeholder="搜索手机号"
                    />
                    {isInvalid && (
                      <FieldError errors={field.state.meta.errors} />
                    )}
                  </FieldContent>
                </Field>
              );
            }}
          </form.Field>
        </div>
        <Field orientation={"responsive"}>
          <Button type="submit" form={formId}>
            <SpinnerWrapper isLoading={props.isLoading}>
              <Search />
            </SpinnerWrapper>
            搜索
          </Button>
          <Button variant={"outline"} type="reset" form={formId}>
            <RotateCcw />
            重置
          </Button>
        </Field>
      </FieldGroup>
    </form>
  );
};
