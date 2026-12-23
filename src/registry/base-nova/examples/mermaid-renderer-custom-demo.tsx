"use client"

import * as React from "react"
import { AlertTriangleIcon, SparklesIcon } from "lucide-react"
import { MermaidRenderer } from "@/registry/base-nova/components/mermaid-renderer"
import { Button } from "@/registry/base-nova/ui/button"

const VALID_GRAPH = `graph TD
  Client([Browser]) --> Registry[bharath-ui/r/*.json]
  Registry --> CLI[npx shadcn@latest add]
  CLI --> App[Your React App]`

const INVALID_GRAPH = `graph TD
  Start --> [Broken Syntax`

export default function MermaidRendererCustomDemo() {
  const [broken, setBroken] = React.useState(false)
  const [lastEvent, setLastEvent] = React.useState("Rendered")

  return (
    <div className="w-full space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Button
            type="button"
            size="xs"
            variant={!broken ? "secondary" : "outline"}
            onClick={() => setBroken(false)}
          >
            Valid Diagram
          </Button>
          <Button
            type="button"
            size="xs"
            variant={broken ? "destructive" : "outline"}
            onClick={() => setBroken(true)}
          >
            Trigger Syntax Error
          </Button>
        </div>
        <span className="text-muted-foreground font-mono text-xs">
          status: {lastEvent}
        </span>
      </div>

      <MermaidRenderer
        code={broken ? INVALID_GRAPH : VALID_GRAPH}
        downloadName="registry-flow"
        onRender={(svg) => setLastEvent(`SVG ready (${svg.length} chars)`)}
        onError={(err) => setLastEvent(`Error: ${err.message.split("\n")[0]}`)}
        onCopy={() => setLastEvent("Source copied")}
        renderTools={({ code }) => (
          <Button
            type="button"
            variant="ghost"
            size="icon-xs"
            title="Inspect line count"
            onClick={() =>
              setLastEvent(`Lines: ${code.split("\n").length}`)
            }
          >
            <SparklesIcon className="size-3" />
          </Button>
        )}
        renderError={(error) => (
          <div className="border-destructive/30 bg-destructive/5 text-destructive flex w-full items-start gap-2.5 rounded-md border p-3 text-xs">
            <AlertTriangleIcon className="mt-0.5 size-4 shrink-0" />
            <div>
              <p className="font-medium">Custom Error Slot</p>
              <p className="text-muted-foreground mt-0.5 font-mono">{error}</p>
            </div>
          </div>
        )}
        className="my-0!"
      />
    </div>
  )
}
