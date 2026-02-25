import React from "react";

export const Divider = (props: React.PropsWithChildren) => {
  return (
    <div className="relative flex items-center justify-center gap-3">
      <div className="flex-1 border-t"></div>
      {props.children}
      <div className="flex-1 border-t"></div>
    </div>
  );
};
