import type { NextConfig } from "next";

export default {
  output: "standalone",
  compiler: {
    removeConsole:
      process.env.NODE_ENV === "production"
        ? {
            exclude: ["error", "warn"],
          }
        : false,
  },
  reactCompiler: true,
} satisfies NextConfig;
