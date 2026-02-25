"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchWhoami } from "@/lib/restful";
import { useLocalStore } from "@/hooks/useLocalStore";

type GuestGuardProps = React.PropsWithChildren<{
  fallback?: React.ReactNode;
}>;

export const GuestGuard = (props: GuestGuardProps) => {
  const token = useLocalStore((state) => state.token);

  const query = useQuery({
    ...fetchWhoami(),
    enabled: Boolean(token),
  });

  if (!token) {
    return props.children;
  }

  if (query.isLoading) {
    return <div>Loading...</div>;
  }

  if (query.isError) {
    return props.children;
  }

  return props.fallback;
};
