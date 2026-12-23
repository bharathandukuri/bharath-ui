import Link from "next/link"

import { siteConfig } from "@/lib/config"
import { getPagesFromFolder } from "@/lib/page-tree"
import { source } from "@/lib/source"

function isNewComponent(url: string) {
  const slug = url.split("/").filter(Boolean).pop() ?? ""
  return siteConfig.newComponents.includes(slug)
}

export function ComponentsList() {
  const componentsFolder = source.pageTree.children.find(
    (page) => page.type === "folder" && page.name === "Components"
  )

  if (componentsFolder?.type !== "folder") {
    return null
  }

  const list = getPagesFromFolder(componentsFolder)

  return (
    <div className="not-prose grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 md:gap-x-8 lg:gap-x-16 lg:gap-y-6 xl:gap-x-20">
      {list.map((component) => (
        <Link
          key={component.$id ?? component.url}
          href={component.url}
          className="inline-flex items-center gap-2 text-lg font-medium underline-offset-4 hover:underline md:text-base"
        >
          <span>{component.name}</span>
          {isNewComponent(component.url) && (
            <span
              className="size-2 shrink-0 rounded-full bg-blue-500"
              aria-label="New"
              title="New"
            />
          )}
        </Link>
      ))}
    </div>
  )
}
