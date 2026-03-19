import type { UserView } from "@/db/schema";
import React from "react";

type AuthContextType = {
  user: UserView | null;
};

export const AuthContext = React.createContext<AuthContextType>({
  user: null,
});
