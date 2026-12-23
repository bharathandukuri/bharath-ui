"use client"

import * as React from "react"
import { MermaidRenderer } from "@/registry/base-nova/components/mermaid-renderer"
import { Button } from "@/registry/base-nova/ui/button"

const DIAGRAMS = {
  flowchart: `flowchart LR
  Author[Write Markdown] --> Toolbar[markdown-toolbar]
  Toolbar --> Preview[markdown-preview]
  Preview --> Mermaid[mermaid-renderer]`,
  sequence: `sequenceDiagram
  participant User
  participant ImageEditor
  participant Callback
  User->>ImageEditor: Crop 16:9 + Rotate
  ImageEditor->>Callback: onApply({ file, width, height })`,
}

export default function MermaidRendererDemo() {
  const [active, setActive] = React.useState<keyof typeof DIAGRAMS>("flowchart")

  return (
    <div className="w-full space-y-3">
      <div className="flex items-center gap-2">
        <Button
          type="button"
          size="xs"
          variant={active === "flowchart" ? "secondary" : "outline"}
          onClick={() => setActive("flowchart")}
        >
          Flowchart
        </Button>
        <Button
          type="button"
          size="xs"
          variant={active === "sequence" ? "secondary" : "outline"}
          onClick={() => setActive("sequence")}
        >
          Sequence
        </Button>
      </div>
      <MermaidRenderer code={DIAGRAMS[active]} className="my-0!" />
    </div>
  )
}
