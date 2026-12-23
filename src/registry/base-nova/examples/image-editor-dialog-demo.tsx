"use client"

import * as React from "react"
import { ImagePlus } from "lucide-react"
import {
  ImageEditorDialog,
  type ImageEditorResult,
} from "@/registry/base-nova/components/image-editor"
import { Button } from "@/registry/base-nova/ui/button"

const DIALOG_SAMPLE_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="450" viewBox="0 0 800 450">
  <defs>
    <linearGradient id="dbg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0f172a"/>
      <stop offset="100%" stop-color="#1e293b"/>
    </linearGradient>
  </defs>
  <rect width="800" height="450" fill="url(#dbg)"/>
  <circle cx="640" cy="110" r="80" fill="rgba(56,189,248,0.16)"/>
  <text x="64" y="218" fill="#ffffff" font-family="system-ui, -apple-system, sans-serif" font-size="34" font-weight="600">Dialog Mode Sample</text>
  <text x="64" y="258" fill="rgba(255,255,255,0.72)" font-family="ui-monospace, monospace" font-size="18">16:9 default custom crop ratio</text>
</svg>`

const DIALOG_SAMPLE_URL = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(DIALOG_SAMPLE_SVG)}`

export default function ImageEditorDialogDemo() {
  const [open, setOpen] = React.useState(false)
  const [sampleSrc, setSampleSrc] = React.useState<string | null>(null)
  const [result, setResult] = React.useState<ImageEditorResult | null>(null)

  return (
    <div className="w-full space-y-3">
      <div className="flex flex-wrap gap-2">
        <Button
          type="button"
          size="sm"
          onClick={() => {
            setSampleSrc(DIALOG_SAMPLE_URL)
            setOpen(true)
          }}
        >
          <ImagePlus className="size-4" />
          Open with Sample
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          onClick={() => {
            setSampleSrc(null)
            setOpen(true)
          }}
        >
          Open Empty Upload
        </Button>
      </div>

      {result && (
        <div className="bg-muted/30 flex items-center gap-3 rounded-lg border p-3 text-xs">
          <img
            src={result.dataUrl}
            alt={result.alt}
            className="bg-background h-12 w-20 rounded border object-contain"
          />
          <div>
            <p className="font-medium">
              {result.width} &times; {result.height}px
            </p>
            <p className="text-muted-foreground">alt: {result.alt}</p>
          </div>
        </div>
      )}

      <ImageEditorDialog
        open={open}
        onOpenChange={setOpen}
        initialSrc={sampleSrc}
        initialAlt="Dialog Mode Sample"
        defaultAspect="custom"
        defaultCustomRatio={{ width: 16, height: 9 }}
        onApply={(res) => setResult(res)}
      />
    </div>
  )
}
