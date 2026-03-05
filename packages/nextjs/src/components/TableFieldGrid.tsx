import React from "react";
import { FieldGroup } from "./ui/field";

export const TableFieldGrid = (props: React.PropsWithChildren) => {
  return (
    <FieldGroup>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {props.children}
      </div>
    </FieldGroup>
  );
};
