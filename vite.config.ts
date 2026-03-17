import { defineConfig } from "vite-plus";

export default defineConfig({
  fmt: {
    sortTailwindcss: {
      attributes: ["custom-class"],
    },
  },
});
