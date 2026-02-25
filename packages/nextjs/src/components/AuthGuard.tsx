"use client";
import { useLocalStore } from "@/hooks/useLocalStore";
import { fetchWhoami } from "@/lib/restful";
import { useQuery } from "@tanstack/react-query";
import React from "react";

type AuthGuardProps = React.PropsWithChildren<{
  fallback?: React.ReactNode;
}>;

export const AuthGuard = (props: AuthGuardProps) => {
  const token = useLocalStore((state) => state.token);

  const query = useQuery({
    ...fetchWhoami(),
  });

  if (!token) {
    return props.fallback;
  }

  if (query.isLoading) {
    return <div>Loading...</div>;
  }

  if (query.isError) {
    return props.fallback;
  }

  return props.children;
};
