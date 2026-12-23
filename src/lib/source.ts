import fs from "node:fs/promises"
import path from "node:path"
import { docs } from "fumadocs-mdx:collections/server"
import { type InferPageType, loader } from "fumadocs-core/source"

export const source = loader({
  baseUrl: "/docs",
  source: docs.toFumadocsSource(),
  plugins: [],
})

export async function getLLMText(page: InferPageType<typeof source>) {
  try {
    const raw = await fs.readFile(
      path.join(process.cwd(), "content/docs", page.path),
      "utf-8"
    )
    const body = raw.replace(/^---[\s\S]*?---\s*/, "")
    return `# ${page.data.title}\n\n${body}`
  } catch {
    return `# ${page.data.title}\n\n${page.data.description ?? ""}`
  }
}
