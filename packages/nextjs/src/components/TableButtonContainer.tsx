import React from "react";
import { CardContent } from "./ui/card";

export const TableButtonContainer = (props: React.PropsWithChildren) => {
  return (
    <>
      <div className="border-t"></div>
      <CardContent>
        <div className="flex flex-col flex-wrap items-stretch gap-3 sm:flex-row">
          {props.children}
        </div>
      </CardContent>
    </>
  );
};
