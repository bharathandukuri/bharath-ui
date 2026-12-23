import * as React from "react"
import { Check, Copy, Terminal } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type PkgManager = "npm" | "pnpm" | "yarn" | "bun"

const PKG_MANAGERS: { id: PkgManager; label: string; prefix: string }[] = [
  { id: "npm", label: "npm", prefix: "npx" },
  { id: "pnpm", label: "pnpm", prefix: "pnpm dlx" },
  { id: "yarn", label: "yarn", prefix: "yarn dlx" },
  { id: "bun", label: "bun", prefix: "bunx" },
]

export function CopyButton({
  value,
  className,
}: {
  value: string
  className?: string
}) {
  const [copied, setCopied] = React.useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1600)
    } catch {
      // Clipboard blocked in non-HTTPS test contexts
    }
  }

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      onClick={handleCopy}
      aria-label="Copy code"
      className={cn("h-7 w-7 text-muted-foreground hover:text-foreground", className)}
    >
      {copied ? (
        <Check className="h-3.5 w-3.5 text-emerald-500" />
      ) : (
        <Copy className="h-3.5 w-3.5" />
      )}
    </Button>
  )
}

export function CodeSnippet({
  code,
  filename,
  language,
  className,
}: {
  code: string
  filename?: string
  language?: string
  className?: string
}) {
  const trimmed = code.trim()
  return (
    <div
      className={cn(
        "group relative my-4 overflow-hidden rounded-lg border border-border bg-muted/40 text-sm",
        className
      )}
    >
      {(filename || language) && (
        <div className="flex items-center justify-between border-b border-border bg-muted/60 px-3.5 py-2 text-xs text-muted-foreground">
          <span className="font-mono font-medium text-foreground/90">
            {filename ?? language}
          </span>
          <CopyButton value={trimmed} />
        </div>
      )}
      {!filename && !language && (
        <div className="absolute top-2 right-2 z-10 opacity-0 transition-opacity group-hover:opacity-100 focus-within:opacity-100">
          <CopyButton value={trimmed} className="bg-background/80 backdrop-blur-xs" />
        </div>
      )}
      <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-relaxed text-foreground">
        <code>{trimmed}</code>
      </pre>
    </div>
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

  return (
    <div
      className={cn(
        "my-4 overflow-hidden rounded-lg border border-border bg-muted/40",
        className
      )}
    >
      <div className="flex items-center justify-between border-b border-border bg-muted/60 px-3 py-1.5">
        <div className="flex items-center gap-1">
          <Terminal className="mr-1.5 h-3.5 w-3.5 text-muted-foreground" />
          {PKG_MANAGERS.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setManager(m.id)}
              className={cn(
                "rounded-md px-2.5 py-1 text-xs font-medium transition-colors",
                manager === m.id
                  ? "bg-background text-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {m.label}
            </button>
          ))}
        </div>
        <CopyButton value={fullCommand} />
      </div>
      <pre className="overflow-x-auto px-4 py-3.5 font-mono text-[13px] text-foreground">
        <code>{fullCommand}</code>
      </pre>
    </div>
  )
}

export function ComponentPreview({
  preview,
  code,
  filename,
  className,
}: {
  preview: React.ReactNode
  code: string
  filename?: string
  className?: string
}) {
  const [tab, setTab] = React.useState<"preview" | "code">("preview")

  return (
    <div className={cn("my-5", className)}>
      <div className="mb-2.5 flex items-center justify-between">
        <div className="inline-flex rounded-lg border border-border bg-muted/50 p-0.5">
          <button
            type="button"
            onClick={() => setTab("preview")}
            className={cn(
              "rounded-md px-3 py-1 text-xs font-medium transition-colors",
              tab === "preview"
                ? "bg-background text-foreground shadow-xs"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            Preview
          </button>
          <button
            type="button"
            onClick={() => setTab("code")}
            className={cn(
              "rounded-md px-3 py-1 text-xs font-medium transition-colors",
              tab === "code"
                ? "bg-background text-foreground shadow-xs"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            Code
          </button>
        </div>
        {tab === "code" && <CopyButton value={code.trim()} />}
      </div>

      {tab === "preview" ? (
        <div className="overflow-hidden rounded-xl border border-border bg-background p-4 sm:p-6">
          {preview}
        </div>
      ) : (
        <CodeSnippet code={code} filename={filename} className="my-0" />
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
      <div className="mb-3 flex border-b border-border">
        <button
          type="button"
          onClick={() => setMode("cli")}
          className={cn(
            "-mb-px border-b-2 px-4 py-2 text-sm font-medium transition-colors",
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
            "-mb-px border-b-2 px-4 py-2 text-sm font-medium transition-colors",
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
