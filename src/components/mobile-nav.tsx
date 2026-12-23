"use client"

import * as React from "react"
import Link, { type LinkProps } from "next/link"
import { useRouter } from "next/navigation"

import { siteConfig } from "@/lib/config"
import { getPagesFromFolder } from "@/lib/page-tree"
import type { source } from "@/lib/source"
import { cn } from "@/lib/utils"
import { Button } from "@/registry/base-nova/ui/button"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/registry/base-nova/ui/popover"

export function MobileNav({
  tree,
  items,
  className,
}: {
  tree: typeof source.pageTree
  items: { href: string; label: string }[]
  className?: string
}) {
  const [open, setOpen] = React.useState(false)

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
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        render={
          <Button
            variant="ghost"
            className={cn(
              "extend-touch-target h-8 touch-manipulation items-center justify-start gap-2.5 !p-0 hover:bg-transparent focus-visible:bg-transparent focus-visible:ring-0 active:bg-transparent dark:hover:bg-transparent",
              className
            )}
          />
        }
      >
        <div className="relative flex h-8 w-4 items-center justify-center">
          <div className="relative size-4">
            <span
              className={cn(
                "bg-foreground absolute left-0 block h-0.5 w-4 transition-all duration-100",
                open ? "top-[0.4rem] -rotate-45" : "top-1"
              )}
            />
            <span
              className={cn(
                "bg-foreground absolute left-0 block h-0.5 w-4 transition-all duration-100",
                open ? "top-[0.4rem] rotate-45" : "top-2.5"
              )}
            />
          </div>
          <span className="sr-only">Toggle Menu</span>
        </div>
        <span className="flex h-8 items-center text-lg leading-none font-medium">
          Menu
        </span>
      </PopoverTrigger>
      <PopoverContent
        className="bg-background/95 no-scrollbar h-(--available-height) w-(--available-width) overflow-y-auto rounded-none border-none p-0 shadow-none backdrop-blur duration-100"
        align="start"
        side="bottom"
        alignOffset={-16}
        sideOffset={14}
      >
        <div className="flex flex-col gap-8 overflow-auto px-6 py-6">
          <div className="flex flex-col gap-3">
            <div className="text-muted-foreground text-sm font-medium">
              Menu
            </div>
            <div className="flex flex-col gap-3">
              <MobileLink href="/" onOpenChange={setOpen}>
                {siteConfig.name}
              </MobileLink>
              {items.map((item, index) => (
                <MobileLink key={index} href={item.href} onOpenChange={setOpen}>
                  {item.label}
                </MobileLink>
              ))}
            </div>
          </div>

          {sectionItems.length > 0 && (
            <div className="flex flex-col gap-3">
              <div className="text-muted-foreground text-sm font-medium">
                Sections
              </div>
              <div className="flex flex-col gap-3">
                {sectionItems.map((item) => (
                  <MobileLink
                    key={item.url}
                    href={item.url}
                    onOpenChange={setOpen}
                  >
                    {item.name}
                  </MobileLink>
                ))}
              </div>
            </div>
          )}

          {componentFolders.map((folder, index) => {
            const pages = getPagesFromFolder(folder)
            return (
              <div key={index} className="flex flex-col gap-3">
                <div className="text-muted-foreground text-sm font-medium">
                  {folder.name}
                </div>
                <div className="flex flex-col gap-3">
                  {pages.map((item) => (
                    <MobileLink
                      key={item.url}
                      href={item.url}
                      onOpenChange={setOpen}
                    >
                      {item.name}
                    </MobileLink>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </PopoverContent>
    </Popover>
  )
}

function MobileLink({
  href,
  onOpenChange,
  className,
  children,
  ...props
}: LinkProps & {
  onOpenChange?: (open: boolean) => void
  children: React.ReactNode
  className?: string
}) {
  const router = useRouter()
  return (
    <Link
      href={href}
      onClick={() => {
        router.push(href.toString())
        onOpenChange?.(false)
      }}
      className={cn("text-xl font-medium", className)}
      {...props}
    >
      {children}
    </Link>
  )
}
