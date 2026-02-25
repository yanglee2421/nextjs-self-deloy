import { queryOptions } from "@tanstack/react-query";

export const fetchWhoami = () => {
  return queryOptions({
    queryKey: ["whoami"],
    queryFn: async () => {
      const res = await fetch("/api/auth/whoami", { method: "POST" });
      if (!res.ok) {
        throw new Error("Failed to fetch user info");
      }
      return res.json();
    },
  });
};
