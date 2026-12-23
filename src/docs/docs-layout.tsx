import * as React from "react"
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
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

  const currentIdx = FLAT_NAV_ITEMS.findIndex((item) => item.href === route)
  const prevItem = currentIdx > 0 ? FLAT_NAV_ITEMS[currentIdx - 1] : null
  const nextItem =
    currentIdx >= 0 && currentIdx < FLAT_NAV_ITEMS.length - 1
      ? FLAT_NAV_ITEMS[currentIdx + 1]
      : null
  const toc = TOC_BY_ROUTE[route] ?? []

  const navigateAndClose = (nextRoute: DocRoute) => {
    onNavigate(nextRoute)
    setMobileMenuOpen(false)
    setSearchOpen(false)
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-sm">
        <div className="mx-auto flex h-14 max-w-[1400px] items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="h-8 w-8 md:hidden"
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
                <span className="flex h-6 w-6 items-center justify-center rounded-md bg-primary text-xs font-bold text-primary-foreground">
                  B
                </span>
                <span>bharath-ui</span>
              </button>
              <Badge variant="outline" className="hidden text-[10px] sm:inline-flex">
                registry
              </Badge>
            </div>

            <nav className="hidden items-center gap-5 text-sm md:flex">
              <button
                type="button"
                onClick={() => navigateAndClose("/docs")}
                className={cn(
                  "transition-colors hover:text-foreground",
                  route === "/docs" || route === "/docs/installation"
                    ? "font-medium text-foreground"
                    : "text-muted-foreground"
                )}
              >
                Docs
              </button>
              <button
                type="button"
                onClick={() => navigateAndClose("/docs/components/image-editor")}
                className={cn(
                  "transition-colors hover:text-foreground",
                  route.startsWith("/docs/components/")
                    ? "font-medium text-foreground"
                    : "text-muted-foreground"
                )}
              >
                Components
              </button>
              <button
                type="button"
                onClick={() => navigateAndClose("/docs/registry")}
                className={cn(
                  "transition-colors hover:text-foreground",
                  route === "/docs/registry"
                    ? "font-medium text-foreground"
                    : "text-muted-foreground"
                )}
              >
                Registry
              </button>
            </nav>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="flex h-8 w-44 items-center justify-between rounded-md border border-border bg-muted/40 px-2.5 text-xs text-muted-foreground transition-colors hover:bg-muted sm:w-60"
            >
              <span className="flex items-center gap-2 truncate">
                <Search className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">Search docs...</span>
              </span>
              <Kbd className="hidden sm:inline-flex">Ctrl K</Kbd>
            </button>

            <a
              href={GITHUB_REGISTRY_URL}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub repository"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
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
        <div className="border-b border-border bg-background px-4 py-4 md:hidden">
          <div className="space-y-5">
            {NAV_GROUPS.map((group) => (
              <div key={group.title} className="space-y-1.5">
                <div className="px-2 text-xs font-semibold text-foreground">
                  {group.title}
                </div>
                {group.items.map((item) => (
                  <button
                    key={item.href}
                    type="button"
                    onClick={() => navigateAndClose(item.href)}
                    className={cn(
                      "flex w-full items-center justify-between rounded-md px-2 py-1.5 text-left text-sm",
                      route === item.href
                        ? "bg-muted font-medium text-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    <span>{item.title}</span>
                    {item.badge && (
                      <Badge variant="outline" className="text-[10px]">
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

      {/* Main 3-Column Layout */}
      <div className="mx-auto flex max-w-[1400px] px-4 sm:px-6">
        {/* Left Sidebar */}
        <aside className="sticky top-14 hidden h-[calc(100vh-3.5rem)] w-60 shrink-0 overflow-y-auto border-r border-border py-7 pr-4 md:block">
          <div className="space-y-6">
            {NAV_GROUPS.map((group) => (
              <div key={group.title} className="space-y-1">
                <h4 className="px-2.5 pb-1 text-xs font-semibold text-foreground">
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
                        "flex w-full items-center justify-between rounded-md px-2.5 py-1.5 text-left text-[13px] transition-colors",
                        active
                          ? "bg-muted font-medium text-foreground"
                          : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                      )}
                    >
                      <span>{item.title}</span>
                      {item.badge && (
                        <Badge
                          variant="outline"
                          className="h-4 px-1.5 text-[10px] font-normal"
                        >
                          {item.badge}
                        </Badge>
                      )}
                    </button>
                  )
                })}
              </div>
            ))}

            <div className="space-y-1 pt-2">
              <h4 className="px-2.5 pb-1 text-xs font-semibold text-foreground">
                Resources
              </h4>
              <a
                href="/r/registry.json"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-md px-2.5 py-1.5 text-[13px] text-muted-foreground transition-colors hover:bg-muted/50 hover:text-foreground"
              >
                <span>registry.json</span>
                <ExternalLink className="h-3 w-3" />
              </a>
              <a
                href={GITHUB_APP_URL}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-md px-2.5 py-1.5 text-[13px] text-muted-foreground transition-colors hover:bg-muted/50 hover:text-foreground"
              >
                <span>Example App Repo</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="min-w-0 flex-1 py-8 md:px-10">
          <div className="mx-auto max-w-3xl">
            {children}

            {/* Footer Prev/Next */}
            <div className="mt-14 flex items-center justify-between gap-4 border-t border-border pt-6">
              {prevItem ? (
                <Button
                  type="button"
                  variant="outline"
                  className="h-auto flex-col items-start gap-0.5 px-4 py-2.5 text-left"
                  onClick={() => navigateAndClose(prevItem.href)}
                >
                  <span className="flex items-center text-[11px] text-muted-foreground">
                    <ChevronLeft className="mr-1 h-3 w-3" />
                    Previous
                  </span>
                  <span className="text-sm font-medium text-foreground">
                    {prevItem.title}
                  </span>
                </Button>
              ) : (
                <div />
              )}

              {nextItem && (
                <Button
                  type="button"
                  variant="outline"
                  className="h-auto flex-col items-end gap-0.5 px-4 py-2.5 text-right"
                  onClick={() => navigateAndClose(nextItem.href)}
                >
                  <span className="flex items-center text-[11px] text-muted-foreground">
                    Next
                    <ChevronRight className="ml-1 h-3 w-3" />
                  </span>
                  <span className="text-sm font-medium text-foreground">
                    {nextItem.title}
                  </span>
                </Button>
              )}
            </div>
          </div>
        </main>

        {/* Right Table of Contents */}
        <aside className="sticky top-14 hidden h-[calc(100vh-3.5rem)] w-52 shrink-0 overflow-y-auto py-8 pl-4 xl:block">
          {toc.length > 0 && (
            <div className="space-y-2">
              <p className="text-xs font-semibold text-foreground">
                On This Page
              </p>
              <ul className="space-y-1.5 text-xs">
                {toc.map((entry) => (
                  <li
                    key={entry.id}
                    className={entry.depth === 3 ? "pl-3" : undefined}
                  >
                    <a
                      href={`#${entry.id}`}
                      className="block text-muted-foreground transition-colors hover:text-foreground"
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

      {/* Command Search Palette */}
      <CommandDialog
        open={searchOpen}
        onOpenChange={setSearchOpen}
        title="Search documentation"
        description="Jump to any guide, component, or registry endpoint."
      >
        <CommandInput placeholder="Search documentation..." />
        <CommandList>
          <CommandEmpty>No matching pages found.</CommandEmpty>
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
