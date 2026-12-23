"use client"

import { InfoIcon } from "lucide-react"
import { MarkdownPreview } from "@/registry/base-nova/components/markdown-preview"

const ASSET_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="240" viewBox="0 0 640 240">
  <rect width="640" height="240" rx="12" fill="#0f172a"/>
  <circle cx="520" cy="80" r="50" fill="rgba(56,189,248,0.22)"/>
  <text x="36" y="122" fill="#f8fafc" font-family="system-ui, sans-serif" font-size="28" font-weight="600">Resolved asset:banner</text>
  <text x="36" y="158" fill="#94a3b8" font-family="ui-monospace, monospace" font-size="16">Custom width |360 support</text>
</svg>`

const ASSETS = [
  {
    fileId: "banner",
    url: `data:image/svg+xml;charset=utf-8,${encodeURIComponent(ASSET_SVG)}`,
  },
]

const CONTENT = `## Embedded Assets & Custom Callouts

> [!CUSTOM] Custom Callout
> Register custom directive metadata via the \`callouts\` prop.

![Embedded Banner|360](asset:banner)
`

export default function MarkdownPreviewAssetsDemo() {
  return (
    <div className="w-full overflow-hidden rounded-lg border bg-background">
      <MarkdownPreview
        content={CONTENT}
        images={ASSETS}
        compact
        callouts={{
          custom: {
            label: "Custom Callout",
            color: "#0ea5e9",
            icon: InfoIcon,
          },
        }}
      />
    </div>
  )
}
