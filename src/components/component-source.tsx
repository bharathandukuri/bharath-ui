import fs from "node:fs/promises"
import path from "node:path"
import * as React from "react"

import { CodeCollapsibleWrapper } from "@/components/code-collapsible-wrapper"
import { CopyButton } from "@/components/copy-button"
import { getIconForLanguageExtension } from "@/components/icons"
import { highlightCode } from "@/lib/highlight-code"
import { getRegistryItem } from "@/lib/registry"
import { cn } from "@/lib/utils"

export async function ComponentSource({
  name,
  src,
  title,
  language,
  collapsible = true,
  className,
}: React.ComponentProps<"div"> & {
  name?: string
  src?: string
  title?: string
  language?: string
  collapsible?: boolean
}) {
  if (!name && !src) {
    return null
  }

  let code: string | undefined
  let resolvedTitle = title

  if (name) {
    const item = await getRegistryItem(name)
    code = item?.files?.[0]?.content
    if (!resolvedTitle && item?.files?.[0]?.path) {
      resolvedTitle = item.files[0].path.split("/").pop()
    }
  }

  if (src) {
    const file = await fs.readFile(path.join(process.cwd(), src), "utf-8")
    code = file
      .replaceAll("@/registry/base-nova/ui/", "@/components/ui/")
      .replaceAll("@/registry/base-nova/hooks/", "@/hooks/")
      .replaceAll("@/registry/base-nova/lib/", "@/lib/")
      .replaceAll("@/registry/base-nova/components/", "@/components/")
    if (!resolvedTitle) {
      resolvedTitle = path.basename(src)
    }
  }

  if (!code) {
    return null
  }

  const lang = language ?? resolvedTitle?.split(".").pop() ?? "tsx"
  const highlightedCode = await highlightCode(code, lang)

  if (!collapsible) {
    return (
      <div className={cn("relative", className)}>
        <ComponentCode
          code={code}
          highlightedCode={highlightedCode}
          language={lang}
          title={resolvedTitle}
        />
      </div>
    )
  }

  return (
    <CodeCollapsibleWrapper className={className}>
      <ComponentCode
        code={code}
        highlightedCode={highlightedCode}
        language={lang}
        title={resolvedTitle}
      />
    </CodeCollapsibleWrapper>
  )
}

function ComponentCode({
  code,
  highlightedCode,
  language,
  title,
}: {
  code: string
  highlightedCode: string
  language: string
  title: string | undefined
}) {
  return (
    <figure
      data-rehype-pretty-code-figure=""
      className="[&>pre]:max-h-[480px]"
    >
      {title ? (
        <figcaption
          data-rehype-pretty-code-title=""
          className="text-code-foreground flex items-center justify-between gap-2 border-b px-4 py-2 font-mono text-xs"
          data-language={language}
        >
          <span className="flex items-center gap-2 truncate [&_svg]:size-3.5 [&_svg]:opacity-70">
            {getIconForLanguageExtension(language)}
            <span className="truncate">{title}</span>
          </span>
          <CopyButton value={code} />
        </figcaption>
      ) : (
        <CopyButton value={code} className="absolute top-2.5 right-2.5 z-10" />
      )}
      <div dangerouslySetInnerHTML={{ __html: highlightedCode }} />
    </figure>
  )
}
