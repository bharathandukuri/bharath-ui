import type { Registry } from "shadcn/schema"
import { blocks } from "./registry-blocks"
import { examples } from "./registry-examples"

export const registry = {
  name: "bharath-ui",
  homepage: "https://bharath-ui.vercel.app",
  items: [...blocks, ...examples] satisfies Registry["items"],
} satisfies Registry
