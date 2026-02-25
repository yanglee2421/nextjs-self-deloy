"use client";

import { Button } from "@/components/ui/button";
import { useLocalStore } from "@/hooks/useLocalStore";
import { useQueryClient } from "@tanstack/react-query";

export const LoginOut = () => {
  const queryClient = useQueryClient();

  return (
    <Button
      onClick={() => {
        useLocalStore.setState((draft) => {
          draft.token = "";
        });
        queryClient.clear();
      }}
    >
      Logout
    </Button>
  );
};
