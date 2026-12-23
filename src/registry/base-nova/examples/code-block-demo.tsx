"use client"

import { HighlightedCodeBlock } from "@/registry/base-nova/components/code-block"

const SAMPLE_CODE = `import { useState } from "react"

export function Counter() {
  const [count, setCount] = useState(0)
  return (
    <button onClick={() => setCount((c) => c + 1)}>
      Count: {count}
    </button>
  )
}`

export default function CodeBlockDemo() {
  return (
    <div className="w-full">
      <HighlightedCodeBlock
        code={SAMPLE_CODE}
        language="tsx"
        filename="components/counter.tsx"
        lineNumbers
        addedLines={[4]}
        highlightLines={[6]}
      />
    </div>
  )
}
