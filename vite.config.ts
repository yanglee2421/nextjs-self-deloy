import { defineConfig } from "vite-plus";

export default defineConfig({
  fmt: {
    sortTailwindcss: {
      attributes: ["custom-class"],
    },
  },
  lint: {
    plugins: ["eslint", "oxc", "typescript"],
    rules: {
      "consistent-type-imports": "error",
    },
  },
});
