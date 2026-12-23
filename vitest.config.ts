import path from "node:path"
import { fileURLToPath } from "node:url"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vitest/config"

const __dirname = path.dirname(fileURLToPath(import.meta.url))

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./vitest.setup.ts"],
    include: ["src/**/*.test.{ts,tsx}"],
    coverage: {
      provider: "v8",
      reporter: ["text", "html"],
      include: [
        "src/registry/base-nova/components/**",
        "src/registry/base-nova/hooks/use-dom-dark.ts",
        "src/registry/base-nova/hooks/use-highlighted-code.ts",
        "src/registry/base-nova/lib/highlighter.tsx",
      ],
      exclude: ["**/index.ts", "**/types.ts"],
    },
  },
})
