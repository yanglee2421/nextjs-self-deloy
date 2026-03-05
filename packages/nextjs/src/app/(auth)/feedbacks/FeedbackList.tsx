"use client";
import { SpinnerWrapper } from "@/components/SpinnerWrapper";
import { TableButtonContainer } from "@/components/TableButtonContainer";
import { TableContainer } from "@/components/TableContainer";
import { TableFieldGrid } from "@/components/TableFieldGrid";
import { TablePagination } from "@/components/TablePagination";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { usePagination } from "@/shared/client/usePagination";
import { readFeedbackList } from "@/shared/server/action";
import { useForm } from "@tanstack/react-form";
import { useQuery } from "@tanstack/react-query";
import { RefreshCcw, RotateCcw, Search } from "lucide-react";
import React from "react";
import z from "zod";
import { FeedbackTable } from "./FeedbackTable";

const calculateFeedbackStatus = (status: string) => {
  switch (status) {
    case "pending":
    case "replied":
    case "resolved":
      return status;
    default:
      return void 0;
  }
};

const calculateFeedbackPayload = ({
  pageIndex,
  pageSize,
  feedbackStatus,
}: {
  pageIndex: number;
  pageSize: number;
  feedbackStatus: string;
}): Parameters<typeof readFeedbackList> => {
  return [
    {
      pageIndex,
      pageSize,
      feedbackStatus: calculateFeedbackStatus(feedbackStatus),
    },
  ];
};

const formSchema = z.object({
  feedbackStatus: z.string(),
});

type FormValues = z.infer<typeof formSchema>;

export const FeedbackList = () => {
  const [feedbackStatus, setFeedbackStatus] = React.useState("");

  const formId = React.useId();

  const { pageIndex, pageSize, setPageIndex, setPageSize } = usePagination();

  const form = useForm({
    defaultValues: {
      feedbackStatus: "",
    } as FormValues,
    validators: {
      onChange: formSchema,
    },
    onSubmit: async ({ value }) => {
      setPageIndex(0);
      setFeedbackStatus(value.feedbackStatus);
    },
  });

  const payload = calculateFeedbackPayload({
    pageIndex,
    pageSize,
    feedbackStatus,
  });

  const query = useQuery({
    queryKey: ["feedbacks", payload],
    queryFn: async () => {
      return readFeedbackList(...payload);
    },
  });

  const rows = query.data?.rows ?? [];
  const total = query.data?.total ?? 0;

  return (
    <Card className="pb-0">
      <CardHeader>
        <CardTitle>用户反馈</CardTitle>
        <CardDescription></CardDescription>
        <CardAction>
          <Button
            size={"icon"}
            variant={"outline"}
            disabled={query.isPending}
            onClick={() => query.refetch()}
          >
            <SpinnerWrapper isLoading={query.isRefetching}>
              <RefreshCcw />
            </SpinnerWrapper>
          </Button>
        </CardAction>
      </CardHeader>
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
          <TableFieldGrid>
            <form.Field name="feedbackStatus">
              {(field) => {
                const isInvalid =
                  !field.state.meta.isValid && field.state.meta.isTouched;

                return (
                  <Field data-invalid={isInvalid}>
                    <FieldLabel>反馈状态</FieldLabel>
                    <Select
                      value={field.state.value}
                      onValueChange={field.handleChange}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="请选择反馈状态" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          <SelectGroup>
                            <SelectItem value="all">全部</SelectItem>
                            <SelectItem value="pending">待处理</SelectItem>
                            <SelectItem value="replied">已回复</SelectItem>
                            <SelectItem value="resolved">已解决</SelectItem>
                          </SelectGroup>
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                    <FieldError errors={field.state.meta.errors} />
                  </Field>
                );
              }}
            </form.Field>
          </TableFieldGrid>
        </form>
      </CardContent>
      <TableButtonContainer>
        <form.Subscribe
          selector={(state) => [state.canSubmit, state.isSubmitting]}
        >
          {([canSubmit, isSubmitting]) => (
            <Button type="submit" form={formId} disabled={!canSubmit}>
              <SpinnerWrapper isLoading={isSubmitting}>
                <Search />
              </SpinnerWrapper>
              搜索
            </Button>
          )}
        </form.Subscribe>
        <Button variant={"secondary"} type="reset" form={formId}>
          <RotateCcw />
          重置
        </Button>
      </TableButtonContainer>
      <TableContainer
        footer={
          <TablePagination
            pageIndex={pageIndex}
            pageSize={pageSize}
            onPageIndexChange={setPageIndex}
            onPageSizeChange={setPageSize}
            total={total}
          />
        }
      >
        <FeedbackTable data={rows} total={total} />
      </TableContainer>
    </Card>
  );
};
