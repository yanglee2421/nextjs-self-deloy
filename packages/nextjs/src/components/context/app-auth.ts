"use client";
import React from "react";

interface User {
  name: string;
  avatar: string;
  email: string;
}

interface AppAuthContextValue {
  user?: User;
}

export const AppAuthContext = React.createContext<AppAuthContextValue>({});

export const useAppAuth = () => {
  const value = React.use(AppAuthContext);

  return value;
};
