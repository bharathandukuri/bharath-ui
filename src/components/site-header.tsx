import Link from "next/link"

import { CommandMenu } from "@/components/command-menu"
import { GitHubLink } from "@/components/github-link"
import { Icons } from "@/components/icons"
import { MainNav } from "@/components/main-nav"
import { MobileNav } from "@/components/mobile-nav"
import { ModeSwitcher } from "@/components/mode-switcher"
import { siteConfig } from "@/lib/config"
import { source } from "@/lib/source"
import { Separator } from "@/registry/base-nova/ui/separator"

export function SiteHeader() {
  const pageTree = source.pageTree

  return (
    <header className="bg-background/95 supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50 w-full backdrop-blur-sm">
      <div className="mx-auto flex h-14 w-full max-w-[1600px] items-center gap-2 px-6">
        <MobileNav
          tree={pageTree}
          items={siteConfig.navItems}
          className="flex lg:hidden"
        />
        <Link
          href="/"
          className="mr-2 hidden items-center gap-2 font-semibold tracking-tight lg:flex"
        >
          <Icons.logo className="size-5" />
          <span className="sr-only">{siteConfig.name}</span>
        </Link>
        <MainNav items={siteConfig.navItems} className="hidden lg:flex" />

        <div className="ml-auto flex items-center gap-2">
          <div className="hidden md:block">
            <CommandMenu tree={pageTree} />
          </div>
          <Separator orientation="vertical" className="mx-1 hidden h-4 md:block" />
          <GitHubLink />
          <Separator orientation="vertical" className="hidden h-4 lg:block" />
          <ModeSwitcher />
        </div>
      </div>
    </header>
  )
}
