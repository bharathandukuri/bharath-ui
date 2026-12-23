"use client"

import { TerminalIcon } from "lucide-react"
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockFooter,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
} from "@/registry/base-nova/components/code-block"

const RAW_DIFF = `export const config = {
-  apiUrl: "http://localhost:3000"
+  apiUrl: "https://api.example.com"
}`

export default function CodeBlockComposableDemo() {
  return (
    <div className="w-full space-y-4">
      <CodeBlock size="sm">
        <CodeBlockHeader>
          <CodeBlockTitle>
            <TerminalIcon />
            config.ts
          </CodeBlockTitle>
          <CodeBlockActions>
            <CodeBlockCopyButton value={RAW_DIFF} />
          </CodeBlockActions>
        </CodeBlockHeader>
        <CodeBlockContent lineNumbers>
          <CodeBlockLine>{"export const config = {"}</CodeBlockLine>
          <CodeBlockLine variant="removed">
            {'  apiUrl: "http://localhost:3000",'}
          </CodeBlockLine>
          <CodeBlockLine variant="added">
            {'  apiUrl: "https://api.example.com",'}
          </CodeBlockLine>
          <CodeBlockLine>{"}"}</CodeBlockLine>
        </CodeBlockContent>
        <CodeBlockFooter className="text-xs">
          1 addition, 1 deletion
        </CodeBlockFooter>
      </CodeBlock>
    </div>
  )
}
