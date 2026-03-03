import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";

type TablePaginationProps = {
  pageIndex: number;
  pageSize: number;
  total: number;
  onPageIndexChange: (pageIndex: number) => void;
  onPageSizeChange: (pageSize: number) => void;

  selectedRowCount?: number;
};

export const TablePagination = (props: TablePaginationProps) => {
  return (
    <div className="flex items-center justify-between border-t px-4 py-3">
      <div className="text-muted-foreground hidden flex-1 text-sm lg:flex">
        {props.selectedRowCount ?? 0} / {props.total} 行已选择。
      </div>
      <div className="flex w-full items-center gap-8 lg:w-fit">
        <div className="hidden items-center gap-2 lg:flex">
          <Label htmlFor="rows-per-page" className="text-sm font-medium">
            每页行数
          </Label>
          <Select
            value={`${props.pageSize}`}
            onValueChange={(value) => {
              props.onPageSizeChange(Number(value));
            }}
          >
            <SelectTrigger size="sm" className="w-20" id="rows-per-page">
              <SelectValue placeholder={props.pageSize} />
            </SelectTrigger>
            <SelectContent side="top">
              {[20, 30, 40, 50].map((pageSize) => (
                <SelectItem key={pageSize} value={`${pageSize}`}>
                  {pageSize}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="flex w-fit items-center justify-center text-sm font-medium">
          {props.pageIndex + 1} / {Math.ceil(props.total / props.pageSize)}
        </div>
        <div className="ml-auto flex items-center gap-2 lg:ml-0">
          <Button
            variant="outline"
            className="hidden h-8 w-8 p-0 lg:flex"
            onClick={() => props.onPageIndexChange(0)}
            disabled={props.pageIndex === 0}
          >
            <span className="sr-only">第一页</span>
            <ChevronsLeft />
          </Button>
          <Button
            variant="outline"
            className="size-8"
            size="icon"
            onClick={() => props.onPageIndexChange(props.pageIndex - 1)}
            disabled={props.pageIndex === 0}
          >
            <span className="sr-only">上一页</span>
            <ChevronLeft />
          </Button>
          <Button
            variant="outline"
            className="size-8"
            size="icon"
            onClick={() => props.onPageIndexChange(props.pageIndex + 1)}
            disabled={
              props.pageIndex >= Math.ceil(props.total / props.pageSize) - 1
            }
          >
            <span className="sr-only">下一页</span>
            <ChevronRight />
          </Button>
          <Button
            variant="outline"
            className="hidden size-8 lg:flex"
            size="icon"
            onClick={() =>
              props.onPageIndexChange(
                Math.ceil(props.total / props.pageSize) - 1,
              )
            }
            disabled={
              props.pageIndex >= Math.ceil(props.total / props.pageSize) - 1
            }
          >
            <span className="sr-only">尾页</span>
            <ChevronsRight />
          </Button>
        </div>
      </div>
    </div>
  );
};
