"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { Button } from "@/registry/base-nova/ui/button"

export function ComponentPreviewTabs({
  className,
  align = "center",
  hideCode = false,
  component,
  source,
  ...props
}: React.ComponentProps<"div"> & {
  align?: "center" | "start" | "end"
  hideCode?: boolean
  component: React.ReactNode
  source: React.ReactNode
}) {
  const [isCodeExpanded, setIsCodeExpanded] = React.useState(false)

  return (
    <div
      className={cn(
        "group relative mt-4 mb-10 flex flex-col overflow-hidden rounded-xl border bg-background",
        className
      )}
      {...props}
    >
      <div
        data-slot="preview"
        data-align={align}
        className="preview flex min-h-[360px] w-full justify-center p-6 sm:min-h-[400px] sm:p-8 data-[align=center]:items-center data-[align=end]:items-end data-[align=start]:items-start"
      >
        {component}
      </div>

      {!hideCode && (
        <div
          data-slot="code"
          className="relative border-t bg-code"
        >
          {isCodeExpanded ? (
            <div className="relative **:data-rehype-pretty-code-figure:mt-0! **:data-rehype-pretty-code-figure:rounded-none! **:data-rehype-pretty-code-figure:border-0! [&_pre]:max-h-[460px]">
              <Button
                type="button"
                variant="outline"
                size="xs"
                onClick={() => setIsCodeExpanded(false)}
                className="bg-background/95 hover:bg-background absolute top-2 right-13 z-20 h-7 px-2.5 text-xs shadow-none"
              >
                Hide Code
              </Button>
              {source}
            </div>
          ) : (
            <div className="relative h-[108px] overflow-hidden **:data-rehype-pretty-code-figure:mt-0! **:data-rehype-pretty-code-figure:rounded-none! **:data-rehype-pretty-code-figure:border-0! **:data-rehype-pretty-code-title:hidden! [&_pre]:overflow-hidden!">
              <div className="pointer-events-none select-none opacity-85">
                {source}
              </div>
              <div className="from-code/95 via-code/60 to-code/10 absolute inset-0 z-10 flex items-center justify-center bg-gradient-to-t">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setIsCodeExpanded(true)}
                  className="bg-background/95 hover:bg-background border-border/80 rounded-lg px-3.5 text-xs font-medium shadow-sm"
                >
                  View Code
                </Button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
