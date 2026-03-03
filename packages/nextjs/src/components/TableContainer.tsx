import React from "react";

type TableContainerProps = React.PropsWithChildren<{
  footer?: React.ReactNode;
}>;

export const TableContainer = (props: TableContainerProps) => {
  return (
    <div>
      <div className="w-full overflow-x-auto">{props.children}</div>
      {props.footer}
    </div>
  );
};
