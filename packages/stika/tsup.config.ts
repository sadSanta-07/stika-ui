import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["src/index.tsx"],
  format: ["esm", "cjs"],
  dts: true,
  clean: true,
  sourcemap: true,
  external: ["react", "react/jsx-runtime"],
  banner: { js: '"use client";' },
  tsconfig: "./tsconfig.json",
});