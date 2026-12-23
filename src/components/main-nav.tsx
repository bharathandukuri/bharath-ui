"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { cn } from "@/lib/utils"
import { Button } from "@/registry/base-nova/ui/button"

export function MainNav({
  items,
  className,
  ...props
}: React.ComponentProps<"nav"> & {
  items: { href: string; label: string }[]
}) {
  const pathname = usePathname()

  return (
    <nav className={cn("items-center gap-1", className)} {...props}>
      {items.map((item) => {
        const isActive =
          item.href === "/docs"
            ? pathname === "/docs"
            : pathname.startsWith(item.href)

        return (
          <Button
            key={item.href}
            variant="ghost"
            size="sm"
            nativeButton={false}
            render={<Link href={item.href} />}
            className={cn(
              "px-2.5 text-sm font-medium hover:bg-transparent dark:hover:bg-transparent",
              isActive
                ? "text-foreground"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {item.label}
          </Button>
        )
      })}
    </nav>
  )
}
