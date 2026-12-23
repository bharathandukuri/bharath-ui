"use client"

import * as React from "react"
import { CheckIcon, ClipboardIcon, TerminalIcon } from "lucide-react"

import { copyToClipboardWithMeta } from "@/components/copy-button"
import { useConfig } from "@/hooks/use-config"
import { Button } from "@/registry/base-nova/ui/button"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/registry/base-nova/ui/tabs"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/registry/base-nova/ui/tooltip"

export function CodeBlockCommand({
  __npm__,
  __yarn__,
  __pnpm__,
  __bun__,
}: React.ComponentProps<"pre"> & {
  __npm__?: string
  __yarn__?: string
  __pnpm__?: string
  __bun__?: string
}) {
  const [config, setConfig] = useConfig()
  const [hasCopied, setHasCopied] = React.useState(false)

  React.useEffect(() => {
    if (!hasCopied) return
    const timer = setTimeout(() => {
      setHasCopied(false)
    }, 2000)
    return () => clearTimeout(timer)
  }, [hasCopied])

  const packageManager = config.packageManager || "pnpm"
  const tabs = React.useMemo(() => {
    return {
      pnpm: __pnpm__,
      npm: __npm__,
      yarn: __yarn__,
      bun: __bun__,
    }
  }, [__npm__, __pnpm__, __yarn__, __bun__])

  const copyCommand = React.useCallback(() => {
    const command = tabs[packageManager]
    if (!command) return
    copyToClipboardWithMeta(command)
    setHasCopied(true)
  }, [packageManager, tabs])

  return (
    <div className="bg-code relative mt-4 overflow-hidden rounded-lg border">
      <Tabs
        value={packageManager}
        className="gap-0"
        onValueChange={(value) => {
          setConfig({
            ...config,
            packageManager: value as "pnpm" | "npm" | "yarn" | "bun",
          })
        }}
      >
        <div className="border-border/60 flex items-center gap-2 border-b px-3 py-1.5">
          <div className="bg-foreground flex size-4 shrink-0 items-center justify-center rounded-[2px] opacity-75">
            <TerminalIcon className="text-code size-3" />
          </div>
          <TabsList className="h-7 rounded-none bg-transparent p-0">
            {Object.entries(tabs).map(([key]) => (
              <TabsTrigger
                key={key}
                value={key}
                className="data-active:bg-accent data-active:border-input h-6 border border-transparent px-2 text-xs data-active:shadow-none"
              >
                {key}
              </TabsTrigger>
            ))}
          </TabsList>
          <Tooltip>
            <TooltipTrigger
              render={
                <Button
                  data-slot="copy-button"
                  size="icon-sm"
                  variant="ghost"
                  className="ml-auto size-7 text-muted-foreground hover:text-foreground"
                  onClick={copyCommand}
                />
              }
            >
              <span className="sr-only">Copy</span>
              {hasCopied ? (
                <CheckIcon className="size-3.5" />
              ) : (
                <ClipboardIcon className="size-3.5" />
              )}
            </TooltipTrigger>
            <TooltipContent>
              {hasCopied ? "Copied" : "Copy to Clipboard"}
            </TooltipContent>
          </Tooltip>
        </div>
        <div className="no-scrollbar overflow-x-auto">
          {Object.entries(tabs).map(([key, value]) => (
            <TabsContent key={key} value={key} className="mt-0 px-4 py-3">
              <pre className="m-0 bg-transparent p-0">
                <code
                  className="relative font-mono text-xs leading-relaxed"
                  data-language="bash"
                >
                  {value}
                </code>
              </pre>
            </TabsContent>
          ))}
        </div>
      </Tabs>
    </div>
  )
}
