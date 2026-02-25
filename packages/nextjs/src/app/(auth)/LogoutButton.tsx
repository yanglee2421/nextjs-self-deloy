"use client";
import { Button } from "@/components/ui/button";

import { useFormStatus } from "react-dom";

export const LogoutButton = () => {
  const formStatus = useFormStatus();

  return (
    <Button type="submit" disabled={formStatus.pending}>
      Logout
    </Button>
  );
};
