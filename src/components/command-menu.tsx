"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import {
  ArrowRightIcon,
  CornerDownLeftIcon,
  LaptopIcon,
  MoonIcon,
  SearchIcon,
  SunIcon,
} from "lucide-react"
import { useTheme } from "next-themes"

import type { source } from "@/lib/source"
import { cn } from "@/lib/utils"
import { Button } from "@/registry/base-nova/ui/button"
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/registry/base-nova/ui/command"
import { Kbd, KbdGroup } from "@/registry/base-nova/ui/kbd"

export function CommandMenu({
  tree,
}: {
  tree: typeof source.pageTree
}) {
  const router = useRouter()
  const { setTheme } = useTheme()
  const [open, setOpen] = React.useState(false)

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || e.key === "/") {
        if (
          (e.target instanceof HTMLElement && e.target.isContentEditable) ||
          e.target instanceof HTMLInputElement ||
          e.target instanceof HTMLTextAreaElement ||
          e.target instanceof HTMLSelectElement
        ) {
          return
        }

        e.preventDefault()
        setOpen((prev) => !prev)
      }
    }

    document.addEventListener("keydown", down)
    return () => document.removeEventListener("keydown", down)
  }, [])

  const runCommand = React.useCallback((command: () => void) => {
    setOpen(false)
    command()
  }, [])

  const topPages: { name: string; url: string }[] = []
  const folders: {
    name: string
    items: { name: string; url: string }[]
  }[] = []

  for (const node of tree.children) {
    if (node.type === "page") {
      topPages.push({ name: String(node.name), url: node.url })
    } else if (node.type === "folder") {
      if (node.index) {
        topPages.push({ name: String(node.index.name), url: node.index.url })
      }
      const items: { name: string; url: string }[] = []
      for (const child of node.children) {
        if (child.type === "page") {
          items.push({ name: String(child.name), url: child.url })
        }
      }
      folders.push({ name: String(node.name), items })
    }
  }

  return (
    <>
      <Button
        variant="secondary"
        className={cn(
          "bg-surface text-foreground dark:bg-card relative h-8 w-full justify-start pl-3 font-normal shadow-none sm:pr-12 md:w-48 lg:w-56 xl:w-64"
        )}
        onClick={() => setOpen(true)}
      >
        <SearchIcon className="text-muted-foreground size-3.5" />
        <span className="hidden lg:inline-flex">Search documentation...</span>
        <span className="inline-flex lg:hidden">Search...</span>
        <div className="absolute top-1.5 right-1.5 hidden gap-1 sm:flex">
          <KbdGroup>
            <Kbd className="border">⌘</Kbd>
            <Kbd className="border">K</Kbd>
          </KbdGroup>
        </div>
      </Button>
      <CommandDialog
        open={open}
        onOpenChange={setOpen}
        title="Search Documentation"
        description="Search docs pages, components, and theme commands."
        className="sm:max-w-lg"
      >
        <Command>
          <CommandInput placeholder="Type a command or search..." />
          <CommandList>
            <CommandEmpty>No results found.</CommandEmpty>
            {topPages.length > 0 && (
              <CommandGroup heading="Sections">
                {topPages.map((page) => (
                  <CommandItem
                    key={page.url}
                    value={page.name}
                    onSelect={() => runCommand(() => router.push(page.url))}
                  >
                    <ArrowRightIcon />
                    <span>{page.name}</span>
                  </CommandItem>
                ))}
              </CommandGroup>
            )}
            {folders.map((folder) => (
              <CommandGroup key={folder.name} heading={folder.name}>
                {folder.items.map((item) => (
                  <CommandItem
                    key={item.url}
                    value={`${folder.name} ${item.name}`}
                    onSelect={() => runCommand(() => router.push(item.url))}
                  >
                    <ArrowRightIcon />
                    <span>{item.name}</span>
                  </CommandItem>
                ))}
              </CommandGroup>
            ))}
            <CommandSeparator />
            <CommandGroup heading="Theme">
              <CommandItem
                value="theme light"
                onSelect={() => runCommand(() => setTheme("light"))}
              >
                <SunIcon />
                <span>Light Theme</span>
                <CommandShortcut>D</CommandShortcut>
              </CommandItem>
              <CommandItem
                value="theme dark"
                onSelect={() => runCommand(() => setTheme("dark"))}
              >
                <MoonIcon />
                <span>Dark Theme</span>
                <CommandShortcut>D</CommandShortcut>
              </CommandItem>
              <CommandItem
                value="theme system"
                onSelect={() => runCommand(() => setTheme("system"))}
              >
                <LaptopIcon />
                <span>System Theme</span>
              </CommandItem>
            </CommandGroup>
          </CommandList>
          <div className="text-muted-foreground flex items-center justify-between border-t bg-muted/40 px-3 py-2 text-xs">
            <div className="flex items-center gap-2">
              <Kbd className="border">
                <CornerDownLeftIcon className="size-3" />
              </Kbd>
              <span>Go to Page</span>
            </div>
            <div className="flex items-center gap-2">
              <Kbd className="border">Esc</Kbd>
              <span>Close</span>
            </div>
          </div>
        </Command>
      </CommandDialog>
    </>
  )
}
