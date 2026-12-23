"use client"

import * as React from "react"
import { RotateCcw } from "lucide-react"
import {
  MarkdownPreview,
  toggleTaskAtLine,
} from "@/registry/base-nova/components/markdown-preview"
import { Button } from "@/registry/base-nova/ui/button"

const SAMPLE_MD = `# Markdown Preview

Built on **shadcn/typeset**, supporting GFM, KaTeX math, callouts, Shiki code blocks, and Mermaid diagrams.

> [!TIP] Interactive Checklists
> Click any task checkbox below to toggle it directly in Markdown state.

- [x] Shiki syntax highlighting
- [ ] Click this checkbox to toggle \`[ ]\` / \`[x]\`

$$
\\sum_{i=1}^{n} i = \\frac{n(n + 1)}{2}
$$

\`\`\`ts
export function greet(name: string) {
  return \`Hello, \${name}!\`
}
\`\`\`

\`\`\`mermaid
flowchart LR
  Markdown --> RemarkRehype[remark + rehype]
  RemarkRehype --> Typeset[shadcn typeset]
\`\`\`

| Feature | Package | Status |
| :--- | :---: | ---: |
| Code | Shiki | Ready |
| Math | KaTeX | Ready |
`

export default function MarkdownPreviewDemo() {
  const [content, setContent] = React.useState(SAMPLE_MD)
  const [font, setFont] = React.useState<"sans" | "serif">("sans")

  return (
    <div className="w-full space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <Button
            type="button"
            size="xs"
            variant={font === "sans" ? "secondary" : "outline"}
            onClick={() => setFont("sans")}
          >
            Sans
          </Button>
          <Button
            type="button"
            size="xs"
            variant={font === "serif" ? "secondary" : "outline"}
            onClick={() => setFont("serif")}
          >
            Serif
          </Button>
        </div>
        <Button
          type="button"
          size="xs"
          variant="outline"
          onClick={() => setContent(SAMPLE_MD)}
        >
          <RotateCcw className="size-3" />
          Reset
        </Button>
      </div>

      <div className="h-[440px] overflow-hidden rounded-lg border bg-background">
        <MarkdownPreview
          content={content}
          font={font}
          compact
          onToggleTask={(line) =>
            setContent((prev) => toggleTaskAtLine(prev, line))
          }
        />
      </div>
    </div>
  )
}
