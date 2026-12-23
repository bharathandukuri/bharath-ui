import { promises as fs } from "node:fs"
import path from "node:path"
import { type RegistryItem, registryItemSchema } from "shadcn/schema"
import { Index } from "@/registry/__index__"

export function getRegistryComponent(name: string) {
  return Index[name]?.component
}

export async function getRegistryItem(name: string) {
  const item = Index[name]
  if (!item) return null

  const result = registryItemSchema.safeParse(item)
  if (!result.success) return null

  const pathMappings = buildPathMappings(result.data.files ?? [])

  const files: NonNullable<RegistryItem["files"]> = []
  for (const file of result.data.files ?? []) {
    const absPath = path.resolve(process.cwd(), file.path)
    const raw = await fs.readFile(absPath, "utf-8")
    const code = fixImport(
      file.type !== "registry:page"
        ? raw.replaceAll("export default", "export")
        : raw,
      pathMappings
    )
    files.push({
      ...file,
      content: code,
    })
  }

  const parsed = registryItemSchema.safeParse({
    ...result.data,
    files,
  })

  return parsed.success ? parsed.data : null
}

function buildPathMappings(
  files: Array<{ path?: string; target?: string }>
): Map<string, string> {
  const mappings = new Map<string, string>()
  for (const file of files) {
    if (file.path && file.target) {
      const match = file.path.match(/registry\/base-nova\/(.+)$/)
      if (match) {
        mappings.set(match[1], file.target)
      }
    }
  }
  return mappings
}

export function fixImport(content: string, pathMappings: Map<string, string>) {
  const sortedMappings = Array.from(pathMappings.entries()).sort(
    ([a], [b]) => b.length - a.length
  )

  for (const [sourcePath, targetPath] of sortedMappings) {
    if (sourcePath.startsWith("components/")) {
      const sourceNoExt = sourcePath.replace(/\.(tsx?|jsx?)$/, "")
      const targetNoExt = targetPath.replace(/\.(tsx?|jsx?)$/, "")
      const escaped = sourceNoExt.replace(/\//g, "\\/")
      const re = new RegExp(`@\\/registry\\/base-nova\\/${escaped}`, "g")
      content = content.replace(re, `@/${targetNoExt}`)
    }
  }

  return content
    .replaceAll("@/registry/base-nova/components/", "@/components/")
    .replaceAll("@/registry/base-nova/ui/", "@/components/ui/")
    .replaceAll("@/registry/base-nova/examples/", "@/components/examples/")
    .replaceAll("@/registry/base-nova/hooks/", "@/hooks/")
    .replaceAll("@/registry/base-nova/lib/", "@/lib/")
}
