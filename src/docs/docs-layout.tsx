import * as React from "react"
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  FileCode2,
  Menu,
  Moon,
  Search,
  Sun,
  X,
} from "lucide-react"
import { useTheme } from "@/components/theme-provider"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import { Kbd } from "@/components/ui/kbd"
import { cn } from "@/lib/utils"
import {
  FLAT_NAV_ITEMS,
  GITHUB_APP_URL,
  GITHUB_REGISTRY_URL,
  NAV_GROUPS,
  TOC_BY_ROUTE,
  type DocRoute,
} from "./docs-data"

const LIVE_APP_URL = "https://markdown-editor-taupe-one.vercel.app"

export function DocsLayout({
  route,
  onNavigate,
  children,
}: {
  route: DocRoute
  onNavigate: (route: DocRoute) => void
  children: React.ReactNode
}) {
  const { isDark, setTheme } = useTheme()
  const [searchOpen, setSearchOpen] = React.useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false)
  const [activeId, setActiveId] = React.useState<string>("")

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        setSearchOpen((prev) => !prev)
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

  const toc = TOC_BY_ROUTE[route] ?? []

  // Track active heading in right TOC while scrolling
  React.useEffect(() => {
    if (toc.length === 0) return
    setActiveId(toc[0].id)

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
          }
        }
      },
      { rootMargin: "-72px 0px -70% 0px", threshold: 0.1 }
    )

    for (const item of toc) {
      const el = document.getElementById(item.id)
      if (el) observer.observe(el)
    }

    return () => observer.disconnect()
  }, [route, toc])

  const currentIdx = FLAT_NAV_ITEMS.findIndex((item) => item.href === route)
  const prevItem = currentIdx > 0 ? FLAT_NAV_ITEMS[currentIdx - 1] : null
  const nextItem =
    currentIdx >= 0 && currentIdx < FLAT_NAV_ITEMS.length - 1
      ? FLAT_NAV_ITEMS[currentIdx + 1]
      : null

  const navigateAndClose = (nextRoute: DocRoute) => {
    onNavigate(nextRoute)
    setMobileMenuOpen(false)
    setSearchOpen(false)
  }

  return (
    <div className="relative flex min-h-screen flex-col bg-background text-foreground">
      {/* Top Header (shadcn/ui style) */}
      <header className="sticky top-0 z-40 w-full border-b border-border/60 bg-background/95 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-4 px-4 lg:px-8">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="h-8 w-8 lg:hidden"
                aria-label="Toggle navigation"
                onClick={() => setMobileMenuOpen((v) => !v)}
              >
                {mobileMenuOpen ? (
                  <X className="h-4 w-4" />
                ) : (
                  <Menu className="h-4 w-4" />
                )}
              </Button>

              <button
                type="button"
                onClick={() => navigateAndClose("/docs")}
                className="flex items-center gap-2 text-sm font-semibold tracking-tight text-foreground"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5"
                  aria-hidden="true"
                >
                  <path d="M20.5 7.5 16.5 3.5" />
                  <path d="M19 16 8 5" />
                  <path d="M13 20 4 11" />
                </svg>
                <span>bharath-ui</span>
              </button>
            </div>

            <nav className="hidden items-center gap-1 text-sm lg:flex">
              <button
                type="button"
                onClick={() => navigateAndClose("/docs")}
                className={cn(
                  "rounded-md px-2.5 py-1.5 font-medium transition-colors hover:text-foreground",
                  route === "/docs" || route === "/docs/installation"
                    ? "text-foreground"
                    : "text-muted-foreground"
                )}
              >
                Docs
              </button>
              <button
                type="button"
                onClick={() => navigateAndClose("/docs/components/image-editor")}
                className={cn(
                  "rounded-md px-2.5 py-1.5 font-medium transition-colors hover:text-foreground",
                  route.startsWith("/docs/components/")
                    ? "text-foreground"
                    : "text-muted-foreground"
                )}
              >
                Components
              </button>
              <button
                type="button"
                onClick={() => navigateAndClose("/docs/registry")}
                className={cn(
                  "rounded-md px-2.5 py-1.5 font-medium transition-colors hover:text-foreground",
                  route === "/docs/registry"
                    ? "text-foreground"
                    : "text-muted-foreground"
                )}
              >
                Registry
              </button>
              <a
                href={LIVE_APP_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                Live App
                <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
              </a>
            </nav>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="flex h-8 w-40 items-center justify-between rounded-md border border-input bg-muted/40 px-2.5 text-xs text-muted-foreground shadow-2xs transition-colors hover:bg-muted sm:w-56 lg:w-64"
            >
              <span className="flex items-center gap-2 truncate">
                <Search className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">Search documentation...</span>
              </span>
              <Kbd className="hidden bg-background sm:inline-flex">Ctrl K</Kbd>
            </button>

            <a
              href={GITHUB_REGISTRY_URL}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub repository"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-4 w-4"
                aria-hidden="true"
              >
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
              </svg>
            </a>

            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
              onClick={() => setTheme(isDark ? "light" : "dark")}
            >
              {isDark ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </Button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="border-b border-border bg-background px-4 py-4 lg:hidden">
          <div className="space-y-5">
            {NAV_GROUPS.map((group) => (
              <div key={group.title} className="space-y-1">
                <div className="px-2.5 text-xs font-medium text-muted-foreground">
                  {group.title}
                </div>
                {group.items.map((item) => (
                  <button
                    key={item.href}
                    type="button"
                    onClick={() => navigateAndClose(item.href)}
                    className={cn(
                      "flex w-full items-center justify-between rounded-md px-2.5 py-1.5 text-left text-sm transition-colors",
                      route === item.href
                        ? "bg-accent font-medium text-accent-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    <span>{item.title}</span>
                    {item.badge && (
                      <Badge variant="secondary" className="text-[10px]">
                        {item.badge}
                      </Badge>
                    )}
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Centered shadcn/ui 3-Column Container */}
      <div className="mx-auto flex w-full max-w-[1440px] flex-1 items-start px-4 lg:px-8">
        {/* Left Sidebar */}
        <aside className="sticky top-14 hidden max-h-[calc(100vh-3.5rem)] w-56 shrink-0 overflow-y-auto py-8 pr-6 lg:block">
          <div className="space-y-6">
            {NAV_GROUPS.map((group) => (
              <div key={group.title} className="space-y-1">
                <h4 className="px-2.5 pb-1 text-xs font-medium text-muted-foreground">
                  {group.title}
                </h4>
                {group.items.map((item) => {
                  const active = route === item.href
                  return (
                    <button
                      key={item.href}
                      type="button"
                      onClick={() => navigateAndClose(item.href)}
                      className={cn(
                        "flex w-full items-center justify-between rounded-md px-2.5 py-1.5 text-left text-sm transition-colors",
                        active
                          ? "bg-accent font-medium text-accent-foreground"
                          : "text-muted-foreground hover:bg-accent/50 hover:text-foreground"
                      )}
                    >
                      <span>{item.title}</span>
                      {item.badge && (
                        <span className="h-2 w-2 rounded-full bg-emerald-500/80" title={item.badge} />
                      )}
                    </button>
                  )
                })}
              </div>
            ))}

            <div className="space-y-1 pt-2">
              <h4 className="px-2.5 pb-1 text-xs font-medium text-muted-foreground">
                Links
              </h4>
              <a
                href="/r/registry.json"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-md px-2.5 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-accent/50 hover:text-foreground"
              >
                <span>registry.json</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
              </a>
              <a
                href={LIVE_APP_URL}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-md px-2.5 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-accent/50 hover:text-foreground"
              >
                <span>Markdown App</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
              </a>
              <a
                href={GITHUB_APP_URL}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-md px-2.5 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-accent/50 hover:text-foreground"
              >
                <span>App Source</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
              </a>
            </div>
          </div>
        </aside>

        {/* Main Documentation Body */}
        <main className="min-w-0 flex-1 py-8 lg:px-8">
          <div className="mx-auto max-w-3xl">
            {children}

            {/* Minimal shadcn Prev/Next Links */}
            <div className="mt-14 flex items-center justify-between border-t border-border/60 pt-6">
              {prevItem ? (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="gap-1.5 text-muted-foreground hover:text-foreground"
                  onClick={() => navigateAndClose(prevItem.href)}
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>{prevItem.title}</span>
                </Button>
              ) : (
                <div />
              )}

              {nextItem && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="gap-1.5 text-muted-foreground hover:text-foreground"
                  onClick={() => navigateAndClose(nextItem.href)}
                >
                  <span>{nextItem.title}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              )}
            </div>
          </div>
        </main>

        {/* Right Table of Contents */}
        <aside className="sticky top-14 hidden max-h-[calc(100vh-3.5rem)] w-52 shrink-0 overflow-y-auto py-8 pl-6 xl:block">
          {toc.length > 0 && (
            <div className="space-y-2.5 text-xs">
              <p className="font-medium text-foreground">On This Page</p>
              <ul className="space-y-2">
                {toc.map((entry) => (
                  <li
                    key={entry.id}
                    className={entry.depth === 3 ? "pl-3" : undefined}
                  >
                    <a
                      href={`#${entry.id}`}
                      onClick={() => setActiveId(entry.id)}
                      className={cn(
                        "block transition-colors hover:text-foreground",
                        activeId === entry.id
                          ? "font-medium text-foreground"
                          : "text-muted-foreground"
                      )}
                    >
                      {entry.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>

      {/* Footer */}
      <footer className="border-t border-border/60 py-6">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-2 px-4 text-xs text-muted-foreground sm:flex-row lg:px-8">
          <p>
            Built by{" "}
            <a
              href={GITHUB_REGISTRY_URL}
              target="_blank"
              rel="noreferrer"
              className="font-medium text-foreground underline underline-offset-4"
            >
              bharathandukuri
            </a>
            . Open-code registry powered by shadcn.
          </p>
          <p className="font-mono">
            @bharath-ui · v1.0.0
          </p>
        </div>
      </footer>

      {/* Command Search Palette */}
      <CommandDialog
        open={searchOpen}
        onOpenChange={setSearchOpen}
        title="Search documentation"
        description="Jump to any guide, component, or registry endpoint."
      >
        <CommandInput placeholder="Type a command or search..." />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          {NAV_GROUPS.map((group) => (
            <CommandGroup key={group.title} heading={group.title}>
              {group.items.map((item) => (
                <CommandItem
                  key={item.href}
                  value={`${item.title} ${item.description} ${(item.keywords ?? []).join(" ")}`}
                  onSelect={() => navigateAndClose(item.href)}
                >
                  <FileCode2 className="mr-2 h-4 w-4 text-muted-foreground" />
                  <span>{item.title}</span>
                  {item.badge && (
                    <Badge variant="secondary" className="ml-auto text-[10px]">
                      {item.badge}
                    </Badge>
                  )}
                </CommandItem>
              ))}
            </CommandGroup>
          ))}
        </CommandList>
      </CommandDialog>
    </div>
  )
}
