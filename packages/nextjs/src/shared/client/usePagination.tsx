import React from "react";

export const usePagination = () => {
  const [pageIndex, setPageIndex] = React.useState(0);
  const [pageSize, setPageSize] = React.useState(20);

  return {
    pageIndex,
    pageSize,
    setPageIndex,
    setPageSize,
  };
};
