import { fileURLToPath } from "node:url"
import { defineConfig } from "vitest/config"

export default defineConfig({
  resolve: {
    alias: { "@": fileURLToPath(new URL("./", import.meta.url)) },
  },
  oxc: { jsx: { runtime: "automatic" } },
  test: {
    environment: "jsdom",
    include: ["registry/**/*.test.tsx", "{app,lib}/**/*.test.ts"],
    setupFiles: ["./test/setup.ts"],
    css: false,
    // Renders import each variation cold; the default 5s is too tight while
    // test files run side by side.
    testTimeout: 20000,
  },
})
