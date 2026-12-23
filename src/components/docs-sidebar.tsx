"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { siteConfig } from "@/lib/config"
import { getPagesFromFolder } from "@/lib/page-tree"
import type { source } from "@/lib/source"
import { cn } from "@/lib/utils"

function isNewComponent(url: string) {
  const slug = url.split("/").filter(Boolean).pop() ?? ""
  return siteConfig.newComponents.includes(slug)
}

export function DocsSidebar({
  tree,
}: {
  tree: typeof source.pageTree
}) {
  const pathname = usePathname()

  const sectionItems: { name: React.ReactNode; url: string }[] = []
  const componentFolders: Extract<
    (typeof tree.children)[number],
    { type: "folder" }
  >[] = []

  for (const node of tree.children) {
    if (node.type === "page") {
      sectionItems.push({ name: node.name, url: node.url })
    } else if (node.type === "folder") {
      if (node.index) {
        sectionItems.push({ name: node.index.name, url: node.index.url })
      }
      componentFolders.push(node)
    }
  }

  return (
    <aside className="no-scrollbar sticky top-14 z-30 hidden h-[calc(100svh-3.5rem)] w-full shrink-0 overflow-y-auto py-6 pr-2 lg:block">
      <nav className="flex flex-col gap-6" aria-label="Documentation">
        {sectionItems.length > 0 && (
          <div className="flex flex-col gap-1">
            <h4 className="text-muted-foreground px-2.5 py-1 text-xs font-medium">
              Sections
            </h4>
            <div className="flex flex-col gap-0.5">
              {sectionItems.map((item) => {
                const isActive = pathname === item.url
                return (
                  <Link
                    key={item.url}
                    href={item.url}
                    className={cn(
                      "flex h-[30px] w-full items-center rounded-md border border-transparent px-2.5 text-[0.8rem] font-medium transition-colors",
                      isActive
                        ? "bg-accent border-accent text-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {item.name}
                  </Link>
                )
              })}
            </div>
          </div>
        )}

        {componentFolders.map((folder) => {
          const pages = getPagesFromFolder(folder)
          return (
            <div
              key={folder.$id ?? String(folder.name)}
              className="flex flex-col gap-1"
            >
              <h4 className="text-muted-foreground px-2.5 py-1 text-xs font-medium">
                {folder.name}
              </h4>
              <div className="flex flex-col gap-0.5">
                {pages.map((page) => {
                  const isActive = pathname === page.url
                  return (
                    <Link
                      key={page.url}
                      href={page.url}
                      className={cn(
                        "flex h-[30px] w-full items-center justify-between gap-2 rounded-md border border-transparent px-2.5 text-[0.8rem] font-medium transition-colors",
                        isActive
                          ? "bg-accent border-accent text-foreground"
                          : "text-muted-foreground hover:text-foreground"
                      )}
                    >
                      <span className="truncate">{page.name}</span>
                      {isNewComponent(page.url) && (
                        <span
                          className="size-1.5 shrink-0 rounded-full bg-blue-500"
                          title="New"
                        />
                      )}
                    </Link>
                  )
                })}
              </div>
            </div>
          )
        })}
      </nav>
    </aside>
  )
}
