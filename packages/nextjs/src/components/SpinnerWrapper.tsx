import React from "react";
import { Spinner } from "./ui/spinner";

type SpinnerWrapperProps = React.PropsWithChildren<{
  isLoading?: boolean;
  fallback?: React.ReactNode;
  spinnerProps?: React.ComponentProps<typeof Spinner>;
}>;

export const SpinnerWrapper = (props: SpinnerWrapperProps) => {
  if (props.isLoading) {
    return props.fallback ? (
      props.fallback
    ) : (
      <Spinner {...props.spinnerProps} />
    );
  }

  return props.children;
};
