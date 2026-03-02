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
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useForm } from "@tanstack/react-form";
import { useMutation } from "@tanstack/react-query";
import { RotateCcw, Save } from "lucide-react";
import React from "react";
import { z } from "zod";

type FormValues = z.infer<typeof formSchema>;

const formSchema = z.object({
  status: z.enum(["available", "fault", "maintenance"]),
  cabinet_code: z.string(),
  province: z.string(),
  city: z.string(),
  district: z.string(),
  detail_address: z.string(),
  longitude: z.string(),
  latitude: z.string(),
});

export const CabinetAddForm = () => {
  const formId = React.useId();

  const form = useForm({
    defaultValues: {
      status: "available",
      cabinet_code: "",
      province: "",
      city: "",
      district: "",
      detail_address: "",
      longitude: "",
      latitude: "",
    },
    validators: {
      onChange: formSchema,
    },
    onSubmit: (values) => {},
  });

  const mutation = useMutation({
    mutationFn: async (value: FormValues) => {},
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
            <FieldLegend>新增充电柜</FieldLegend>
            <FieldDescription>新增充电柜信息</FieldDescription>
            <FieldGroup>
              <form.Field name="cabinet_code">
                {(field) => {
                  const isInvalid =
                    field.state.meta.isTouched && !field.state.meta.isValid;

                  return (
                    <Field data-invalid={isInvalid}>
                      <FieldLabel>柜子编号</FieldLabel>
                      <Input
                        value={field.state.value}
                        onChange={(e) => field.handleChange(e.target.value)}
                        onBlur={field.handleBlur}
                        autoComplete="off"
                        placeholder="请输入柜子编号"
                        aria-invalid={isInvalid}
                      />
                      <FieldDescription>请输入柜子编号。</FieldDescription>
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
                    <Field>
                      <FieldLabel>充电柜状态</FieldLabel>
                      <Select value={field.state.value}>
                        <SelectTrigger>
                          <SelectValue placeholder="请选择状态" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectGroup>
                            <SelectLabel>充电柜状态</SelectLabel>
                            <SelectItem value="available">可用</SelectItem>
                            <SelectItem value="fault">损坏</SelectItem>
                            <SelectItem value="maintenance">维修中</SelectItem>
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                      {isInvalid && (
                        <FieldError errors={field.state.meta.errors} />
                      )}
                    </Field>
                  );
                }}
              </form.Field>
              <form.Field name="province">
                {(field) => {
                  const isInvalid =
                    field.state.meta.isTouched && !field.state.meta.isValid;

                  return (
                    <Field data-invalid={isInvalid}>
                      <FieldLabel>省份</FieldLabel>
                      <Input
                        value={field.state.value}
                        onChange={(e) => field.handleChange(e.target.value)}
                        onBlur={field.handleBlur}
                        autoComplete="off"
                        placeholder="请输入省份"
                        aria-invalid={isInvalid}
                      />
                      <FieldDescription>
                        请输入柜子所在的省份。
                      </FieldDescription>
                      {isInvalid && (
                        <FieldError errors={field.state.meta.errors} />
                      )}
                    </Field>
                  );
                }}
              </form.Field>
              <form.Field name="city">
                {(field) => {
                  const isInvalid =
                    field.state.meta.isTouched && !field.state.meta.isValid;

                  return (
                    <Field data-invalid={isInvalid}>
                      <FieldLabel>城市</FieldLabel>
                      <Input
                        value={field.state.value}
                        onChange={(e) => field.handleChange(e.target.value)}
                        onBlur={field.handleBlur}
                        id="city"
                        autoComplete="off"
                        placeholder="请输入城市"
                        aria-invalid={isInvalid}
                      />
                      <FieldDescription>
                        请输入柜子所在的城市。
                      </FieldDescription>
                      {isInvalid && (
                        <FieldError errors={field.state.meta.errors} />
                      )}
                    </Field>
                  );
                }}
              </form.Field>
              <form.Field name="district">
                {(field) => {
                  const isInvalid =
                    field.state.meta.isTouched && !field.state.meta.isValid;

                  return (
                    <Field data-invalid={isInvalid}>
                      <FieldLabel>区县</FieldLabel>
                      <Input
                        value={field.state.value || ""}
                        onChange={(e) => field.handleChange(e.target.value)}
                        onBlur={field.handleBlur}
                        autoComplete="off"
                        placeholder="请输入区县"
                        aria-invalid={isInvalid}
                      />
                      <FieldDescription>
                        请输入柜子所在的区县。
                      </FieldDescription>
                      {isInvalid && (
                        <FieldError errors={field.state.meta.errors} />
                      )}
                    </Field>
                  );
                }}
              </form.Field>
              <form.Field name="detail_address">
                {(field) => {
                  const isInvalid =
                    field.state.meta.isTouched && !field.state.meta.isValid;

                  return (
                    <Field data-invalid={isInvalid}>
                      <FieldLabel>详细地址</FieldLabel>
                      <Input
                        value={field.state.value || ""}
                        onChange={(e) => field.handleChange(e.target.value)}
                        onBlur={field.handleBlur}
                        autoComplete="off"
                        placeholder="请输入详细地址"
                        aria-invalid={isInvalid}
                      />
                      <FieldDescription>
                        请输入柜子所在的详细地址。
                      </FieldDescription>
                      {isInvalid && (
                        <FieldError errors={field.state.meta.errors} />
                      )}
                    </Field>
                  );
                }}
              </form.Field>
              <form.Field name="longitude">
                {(field) => {
                  const isInvalid =
                    field.state.meta.isTouched && !field.state.meta.isValid;

                  return (
                    <Field data-invalid={isInvalid}>
                      <FieldLabel>经度</FieldLabel>
                      <Input
                        value={field.state.value || ""}
                        onChange={(e) => field.handleChange(e.target.value)}
                        onBlur={field.handleBlur}
                        autoComplete="off"
                        placeholder="请输入经度"
                        aria-invalid={isInvalid}
                      />
                      <FieldDescription>
                        请输入柜子所在的经度。
                      </FieldDescription>
                      {isInvalid && (
                        <FieldError errors={field.state.meta.errors} />
                      )}
                    </Field>
                  );
                }}
              </form.Field>
              <form.Field name="latitude">
                {(field) => {
                  const isInvalid =
                    field.state.meta.isTouched && !field.state.meta.isValid;

                  return (
                    <Field data-invalid={isInvalid}>
                      <FieldLabel>纬度</FieldLabel>
                      <Input
                        value={field.state.value || ""}
                        onChange={(e) => field.handleChange(e.target.value)}
                        onBlur={field.handleBlur}
                        autoComplete="off"
                        placeholder="请输入纬度"
                        aria-invalid={isInvalid}
                      />
                      <FieldDescription>
                        请输入柜子所在的纬度。
                      </FieldDescription>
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
