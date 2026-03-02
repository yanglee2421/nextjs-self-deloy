"use client";
import { SpinnerWrapper } from "@/components/SpinnerWrapper";
import { Button } from "@/components/ui/button";
import { CardContent } from "@/components/ui/card";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useForm } from "@tanstack/react-form";
import { Plus, RotateCcw, Search } from "lucide-react";
import Link from "next/link";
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
          <FieldGroup>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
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
                        placeholder="搜索手机号"
                      />
                      {isInvalid && (
                        <FieldError errors={field.state.meta.errors} />
                      )}
                    </Field>
                  );
                }}
              </form.Field>
            </div>
          </FieldGroup>
        </form>
      </CardContent>
      <div className="border-t"></div>
      <CardContent>
        <div className="flex flex-col flex-wrap items-stretch gap-3 sm:flex-row">
          <Button type="submit" form={formId}>
            <SpinnerWrapper isLoading={props.isLoading}>
              <Search />
            </SpinnerWrapper>
            搜索
          </Button>
          <Button variant={"secondary"} type="reset" form={formId}>
            <RotateCcw />
            重置
          </Button>
          <Button asChild variant={"outline"} className="sm:ms-auto">
            <Link href="/users/new">
              <Plus />
              新增用户
            </Link>
          </Button>
        </div>
      </CardContent>
    </>
  );
};
