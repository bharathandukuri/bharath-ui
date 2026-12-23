"use client"

import * as React from "react"
import { RotateCcw } from "lucide-react"
import {
  ImageEditor,
  type ImageEditorResult,
} from "@/registry/base-nova/components/image-editor"
import { Badge } from "@/registry/base-nova/ui/badge"
import { Button } from "@/registry/base-nova/ui/button"

const SAMPLE_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="540" viewBox="0 0 960 540">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#18181b"/>
      <stop offset="50%" stop-color="#0f766e"/>
      <stop offset="100%" stop-color="#0369a1"/>
    </linearGradient>
    <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
      <path d="M 48 0 L 0 0 0 48" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="1"/>
    </pattern>
  </defs>
  <rect width="960" height="540" fill="url(#bg)"/>
  <rect width="960" height="540" fill="url(#grid)"/>
  <circle cx="760" cy="140" r="110" fill="rgba(255,255,255,0.10)"/>
  <circle cx="760" cy="140" r="64" fill="rgba(255,255,255,0.14)"/>
  <rect x="64" y="180" width="520" height="170" rx="18" fill="rgba(9,9,11,0.42)" stroke="rgba(255,255,255,0.22)"/>
  <text x="96" y="255" fill="#ffffff" font-family="system-ui, -apple-system, sans-serif" font-size="38" font-weight="600">bharath-ui sample</text>
  <text x="96" y="302" fill="rgba(255,255,255,0.8)" font-family="ui-monospace, monospace" font-size="20">Crop, pick Custom W:H, rotate, or flip</text>
</svg>`

const SAMPLE_IMAGE_DATA_URL = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(SAMPLE_SVG)}`

export default function ImageEditorDemo() {
  const [result, setResult] = React.useState<ImageEditorResult | null>(null)
  const [resetKey, setResetKey] = React.useState(0)

  return (
    <div className="w-full space-y-3">
      <div className="flex items-center justify-between gap-2">
        <span className="text-muted-foreground text-xs">
          Drag handles, switch to Custom W:H, rotate, flip, or drop/paste an image.
        </span>
        <Button
          type="button"
          variant="outline"
          size="xs"
          onClick={() => {
            setResult(null)
            setResetKey((k) => k + 1)
          }}
        >
          <RotateCcw className="size-3" />
          Reset
        </Button>
      </div>

      <div className="bg-card overflow-hidden rounded-lg border">
        <ImageEditor
          key={resetKey}
          initialSrc={SAMPLE_IMAGE_DATA_URL}
          initialAlt="bharath-ui sample"
          submitLabel="Export Output"
          onApply={(res) => setResult(res)}
        />
      </div>

      {result && (
        <div className="bg-muted/30 flex flex-col gap-3 rounded-lg border p-3 sm:flex-row sm:items-center">
          <img
            src={result.dataUrl}
            alt={result.alt}
            className="bg-background h-16 w-28 shrink-0 rounded border object-contain"
          />
          <div className="space-y-1 text-xs">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="font-medium">onApply Output</span>
              <Badge variant="secondary" className="font-mono text-[10px]">
                {result.width} &times; {result.height}px
              </Badge>
              <Badge variant="outline" className="font-mono text-[10px]">
                {Math.round(result.file.size / 1024)} KB
              </Badge>
              {result.wasModified && (
                <Badge className="text-[10px]">Modified</Badge>
              )}
            </div>
            <p className="text-muted-foreground">
              alt: {result.alt || "(empty)"}
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
