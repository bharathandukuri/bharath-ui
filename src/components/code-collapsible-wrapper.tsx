"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { Button } from "@/registry/base-nova/ui/button"

export function CodeCollapsibleWrapper({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) {
  const [isOpened, setIsOpened] = React.useState(false)

  return (
    <div
      data-slot="code-collapsible"
      data-state={isOpened ? "open" : "closed"}
      className={cn(
        "relative mt-4 overflow-hidden rounded-lg border bg-code",
        className
      )}
      {...props}
    >
      <div
        className={cn(
          "**:data-rehype-pretty-code-figure:mt-0! **:data-rehype-pretty-code-figure:rounded-none! **:data-rehype-pretty-code-figure:border-0!",
          !isOpened
            ? "max-h-60 overflow-hidden [&_pre]:overflow-hidden!"
            : "[&_pre]:max-h-[520px]"
        )}
      >
        {children}
      </div>

      {!isOpened ? (
        <div className="from-code via-code/85 to-code/10 absolute inset-x-0 bottom-0 z-10 flex h-24 items-end justify-center bg-gradient-to-t pb-4">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setIsOpened(true)}
            className="bg-background/95 hover:bg-background h-8 rounded-lg px-3 text-xs font-medium shadow-sm"
          >
            Expand Code
          </Button>
        </div>
      ) : (
        <div className="border-t bg-code/80 flex items-center justify-center py-2">
          <Button
            type="button"
            variant="ghost"
            size="xs"
            onClick={() => setIsOpened(false)}
            className="text-muted-foreground hover:text-foreground h-7 text-xs"
          >
            Collapse Code
          </Button>
        </div>
      )}
    </div>
  )
}
