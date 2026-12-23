import { dirname } from "node:path"
import { fileURLToPath } from "node:url"
import { defineConfig, globalIgnores } from "eslint/config"
import nextVitals from "eslint-config-next/core-web-vitals"
import nextTs from "eslint-config-next/typescript"

const __dirname = dirname(fileURLToPath(import.meta.url))

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    ".source/**",
    "coverage/**",
    "playwright-report/**",
    "test-results/**",
    "public/r/**",
    "next-env.d.ts",
    "src/registry/__index__.tsx",
  ]),
  {
    files: ["src/registry/**"],
    rules: {
      "@next/next/no-img-element": "off",
    },
  },
  {
    rules: {
      "@typescript-eslint/no-unused-vars": [
        "warn",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
      ],
    },
    settings: {
      next: {
        rootDir: __dirname,
      },
    },
  },
])

export default eslintConfig
