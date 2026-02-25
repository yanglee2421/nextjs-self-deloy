import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { immer } from "zustand/middleware/immer";

const storeInitializer = () => {
  return {
    token: "",
  };
};

export const useLocalStore = create<ReturnType<typeof storeInitializer>>()(
  persist(immer(storeInitializer), {
    name: "useLocalStore",
    storage: createJSONStorage(() => window.localStorage),
    version: 1,
  }),
);
