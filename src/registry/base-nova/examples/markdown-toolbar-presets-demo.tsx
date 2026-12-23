"use client"

import * as React from "react"
import { SendIcon } from "lucide-react"
import {
  MarkdownToolbar,
  useTextareaMarkdownAdapter,
  type ToolbarItem,
} from "@/registry/base-nova/components/markdown-toolbar"
import { Button } from "@/registry/base-nova/ui/button"
import { Textarea } from "@/registry/base-nova/ui/textarea"

const CUSTOM_ITEMS: ToolbarItem[] = [
  "h2",
  "bold",
  "italic",
  "inline-code",
  "bullet-list",
  "quote",
  "link",
]

export default function MarkdownToolbarPresetsDemo() {
  const ref = React.useRef<HTMLTextAreaElement>(null)
  const [value, setValue] = React.useState(
    "Select text and format with a minimal custom toolbar."
  )
  const [lastAction, setLastAction] = React.useState<string>("none")

  const { adapter, onChange, textareaProps } = useTextareaMarkdownAdapter({
    ref,
    value,
    onChange: setValue,
  })

  return (
    <div className="w-full space-y-2">
      <div className="overflow-hidden rounded-lg border bg-card">
        <MarkdownToolbar
          adapter={adapter}
          toolbar={CUSTOM_ITEMS}
          showSessionImages={false}
          onExecuteAction={(action) => {
            setLastAction(action.id)
          }}
          extraActions={
            <Button
              type="button"
              size="xs"
              className="ml-auto h-7 gap-1"
              onClick={() => setLastAction("submitted")}
            >
              <SendIcon className="size-3" />
              Post
            </Button>
          }
        />
        <Textarea
          ref={ref}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          {...textareaProps}
          rows={4}
          className="resize-none rounded-none border-0 bg-transparent p-3 text-sm shadow-none focus-visible:ring-0"
        />
      </div>
      <p className="text-muted-foreground font-mono text-xs">
        last action callback: {lastAction}
      </p>
    </div>
  )
}
