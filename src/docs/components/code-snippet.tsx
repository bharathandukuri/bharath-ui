import * as React from "react"
import { Terminal } from "lucide-react"
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
} from "@/components/ui/code-block"
import { useHighlightedCode } from "@/hooks/use-highlighted-code"
import { cn } from "@/lib/utils"

type PkgManager = "pnpm" | "npm" | "yarn" | "bun"

const PKG_MANAGERS: { id: PkgManager; label: string; prefix: string }[] = [
  { id: "pnpm", label: "pnpm", prefix: "pnpm dlx" },
  { id: "npm", label: "npm", prefix: "npx" },
  { id: "yarn", label: "yarn", prefix: "yarn dlx" },
  { id: "bun", label: "bun", prefix: "bunx" },
]

export function CodeSnippet({
  code,
  filename,
  language = "tsx",
  lineNumbers = true,
  className,
  maxHeightClassName,
}: {
  code: string
  filename?: string
  language?: string
  lineNumbers?: boolean
  className?: string
  maxHeightClassName?: string
}) {
  const trimmed = code.trim()
  const lines = useHighlightedCode(trimmed, language)

  return (
    <CodeBlock className={cn("my-4 bg-muted/30 dark:bg-muted/20", className)}>
      {filename ? (
        <CodeBlockHeader className="border-b border-border/80 bg-muted/50 px-3.5 py-2 pt-2">
          <CodeBlockTitle className="font-mono text-xs font-medium text-muted-foreground">
            {filename}
          </CodeBlockTitle>
          <CodeBlockActions>
            <CodeBlockCopyButton value={trimmed} />
          </CodeBlockActions>
        </CodeBlockHeader>
      ) : (
        <CodeBlockActions>
          <CodeBlockCopyButton value={trimmed} />
        </CodeBlockActions>
      )}
      <CodeBlockContent
        lineNumbers={lineNumbers}
        className={cn("text-[13px] leading-relaxed", maxHeightClassName)}
      >
        {lines.map((line, index) => (
          <CodeBlockLine key={index}>{line}</CodeBlockLine>
        ))}
      </CodeBlockContent>
    </CodeBlock>
  )
}

export function PackageManagerCommand({
  command,
  className,
}: {
  /** Remainder after dlx/npx, e.g. "shadcn@latest add @bharath-ui/image-editor" */
  command: string
  className?: string
}) {
  const [manager, setManager] = React.useState<PkgManager>("npm")
  const active = PKG_MANAGERS.find((m) => m.id === manager)!
  const fullCommand = `${active.prefix} ${command}`
  const lines = useHighlightedCode(fullCommand, "bash")

  return (
    <CodeBlock className={cn("my-4 bg-muted/30 dark:bg-muted/20", className)}>
      <CodeBlockHeader className="justify-between border-b border-border/80 bg-muted/50 px-3 py-1.5 pt-1.5">
        <div className="flex items-center gap-1">
          <span className="mr-1.5 flex h-5 w-5 items-center justify-center rounded bg-foreground/10 text-foreground">
            <Terminal className="h-3 w-3" />
          </span>
          {PKG_MANAGERS.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setManager(m.id)}
              className={cn(
                "rounded-md px-2 py-0.5 font-mono text-xs font-medium transition-colors",
                manager === m.id
                  ? "bg-background text-foreground shadow-xs ring-1 ring-border"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {m.label}
            </button>
          ))}
        </div>
        <CodeBlockCopyButton value={fullCommand} />
      </CodeBlockHeader>
      <CodeBlockContent lineNumbers={false} className="py-3 text-[13px]">
        {lines.map((line, index) => (
          <CodeBlockLine key={index}>{line}</CodeBlockLine>
        ))}
      </CodeBlockContent>
    </CodeBlock>
  )
}

export function ComponentPreview({
  preview,
  code,
  filename = "example.tsx",
  language = "tsx",
  className,
  stageClassName,
}: {
  preview: React.ReactNode
  code: string
  filename?: string
  language?: string
  className?: string
  stageClassName?: string
}) {
  const [tab, setTab] = React.useState<"preview" | "code">("preview")

  return (
    <div className={cn("my-5", className)}>
      <div className="mb-3 flex items-center justify-between border-b border-border">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => setTab("preview")}
            className={cn(
              "-mb-px border-b-2 pb-2 text-sm font-medium transition-colors",
              tab === "preview"
                ? "border-foreground text-foreground"
                : "border-transparent text-muted-foreground hover:text-foreground"
            )}
          >
            Preview
          </button>
          <button
            type="button"
            onClick={() => setTab("code")}
            className={cn(
              "-mb-px border-b-2 pb-2 text-sm font-medium transition-colors",
              tab === "code"
                ? "border-foreground text-foreground"
                : "border-transparent text-muted-foreground hover:text-foreground"
            )}
          >
            Code
          </button>
        </div>
      </div>

      {tab === "preview" ? (
        <div
          className={cn(
            "docs-stage-grid overflow-hidden rounded-xl border border-border bg-background p-4 sm:p-6",
            stageClassName
          )}
        >
          {preview}
        </div>
      ) : (
        <CodeSnippet
          code={code}
          filename={filename}
          language={language}
          maxHeightClassName="max-h-[460px] overflow-y-auto"
          className="my-0"
        />
      )}
    </div>
  )
}

export function InstallTabs({
  cliContent,
  manualContent,
}: {
  cliContent: React.ReactNode
  manualContent: React.ReactNode
}) {
  const [mode, setMode] = React.useState<"cli" | "manual">("cli")

  return (
    <div className="my-4">
      <div className="mb-4 flex items-center gap-4 border-b border-border">
        <button
          type="button"
          onClick={() => setMode("cli")}
          className={cn(
            "-mb-px border-b-2 pb-2 text-sm font-medium transition-colors",
            mode === "cli"
              ? "border-foreground text-foreground"
              : "border-transparent text-muted-foreground hover:text-foreground"
          )}
        >
          CLI
        </button>
        <button
          type="button"
          onClick={() => setMode("manual")}
          className={cn(
            "-mb-px border-b-2 pb-2 text-sm font-medium transition-colors",
            mode === "manual"
              ? "border-foreground text-foreground"
              : "border-transparent text-muted-foreground hover:text-foreground"
          )}
        >
          Manual
        </button>
      </div>
      {mode === "cli" ? cliContent : manualContent}
    </div>
  )
}

export function Steps({ children }: { children: React.ReactNode }) {
  return (
    <div className="ml-3.5 border-l border-border pl-7 [counter-reset:step]">
      {children}
    </div>
  )
}

export function Step({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <div className="relative pb-7 last:pb-0 [counter-increment:step] before:absolute before:-left-[calc(1.75rem+0.875rem)] before:top-0 before:flex before:h-7 before:w-7 before:items-center before:justify-center before:rounded-full before:border before:border-border before:bg-muted before:font-mono before:text-xs before:font-semibold before:text-foreground before:content-[counter(step)]">
      <h3 className="mb-2 text-sm font-semibold tracking-tight text-foreground">
        {title}
      </h3>
      <div className="text-sm text-muted-foreground">{children}</div>
    </div>
  )
}
