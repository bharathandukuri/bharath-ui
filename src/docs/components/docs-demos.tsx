import * as React from "react"
import { ImagePlus, RotateCcw } from "lucide-react"
import { toast } from "sonner"
import { CodeMirrorEditor } from "@/components/codemirror-editor"
import {
  ImageEditor,
  ImageEditorDialog,
  type AspectPreset,
  type ImageEditorResult,
} from "@/components/image-editor"
import {
  MarkdownEditor,
  type MarkdownEditorValue,
  type ToolbarConfig,
} from "@/components/markdown"
import { MarkdownPreview } from "@/components/markdown-preview"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

function createSampleCanvas(): HTMLCanvasElement | null {
  if (typeof document === "undefined") return null
  const canvas = document.createElement("canvas")
  canvas.width = 960
  canvas.height = 540
  const ctx = canvas.getContext("2d")
  if (!ctx) return null

  const grad = ctx.createLinearGradient(0, 0, 960, 540)
  grad.addColorStop(0, "#0f172a")
  grad.addColorStop(0.5, "#0b7a75")
  grad.addColorStop(1, "#0284c7")
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, 960, 540)

  ctx.strokeStyle = "rgba(255,255,255,0.14)"
  ctx.lineWidth = 1
  for (let x = 0; x <= 960; x += 60) {
    ctx.beginPath()
    ctx.moveTo(x, 0)
    ctx.lineTo(x, 540)
    ctx.stroke()
  }
  for (let y = 0; y <= 540; y += 60) {
    ctx.beginPath()
    ctx.moveTo(0, y)
    ctx.lineTo(960, y)
    ctx.stroke()
  }

  ctx.fillStyle = "rgba(255,255,255,0.92)"
  ctx.font = "600 42px system-ui, sans-serif"
  ctx.fillText("bharath-ui sample", 64, 240)
  ctx.fillStyle = "rgba(255,255,255,0.75)"
  ctx.font = "400 22px ui-monospace, monospace"
  ctx.fillText("Drag handles, pick Custom W:H, rotate, or flip", 64, 290)
  return canvas
}

function createSampleDataUrl(): string | null {
  return createSampleCanvas()?.toDataURL("image/png") ?? null
}

function createSampleImageFile(name = "sample-landscape.png"): Promise<File | null> {
  return new Promise((resolve) => {
    const canvas = createSampleCanvas()
    if (!canvas) return resolve(null)
    canvas.toBlob((blob) => {
      if (!blob) return resolve(null)
      resolve(new File([blob], name, { type: "image/png" }))
    }, "image/png")
  })
}

export function ImageEditorStandaloneDemo({
  defaultAspect = "free",
  defaultCustomRatio = { width: 21, height: 9 },
}: {
  defaultAspect?: AspectPreset
  defaultCustomRatio?: { width: number; height: number }
}) {
  const [sampleSrc] = React.useState<string | null>(() => createSampleDataUrl())
  const [result, setResult] = React.useState<ImageEditorResult | null>(null)
  const [resetKey, setResetKey] = React.useState(0)

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs text-muted-foreground">
          Try dragging crop handles, switching to <strong>Custom</strong> (W:H),
          rotating, or dropping/pasting your own image.
        </p>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => {
            setResult(null)
            setResetKey((k) => k + 1)
          }}
        >
          <RotateCcw className="mr-1.5 h-3.5 w-3.5" />
          Reset Sample
        </Button>
      </div>

      <div className="overflow-hidden rounded-lg border border-border bg-card">
        <ImageEditor
          key={`${resetKey}-${defaultAspect}`}
          initialSrc={sampleSrc}
          initialAlt="bharath-ui sample"
          defaultAspect={defaultAspect}
          defaultCustomRatio={defaultCustomRatio}
          submitLabel="Export Output"
          onApply={(res) => {
            setResult(res)
            toast.success("Image processed", {
              description: `${res.width}×${res.height} (${res.alt || res.file.name})`,
            })
          }}
        />
      </div>

      {result && (
        <div className="flex flex-col gap-3 rounded-lg border border-border bg-muted/30 p-3 sm:flex-row sm:items-center">
          <img
            src={result.dataUrl}
            alt={result.alt}
            className="h-20 w-32 shrink-0 rounded-md border border-border object-contain bg-background"
          />
          <div className="space-y-1 text-xs">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-medium text-foreground">
                Output Ready
              </span>
              <Badge variant="secondary">
                {result.width} × {result.height}
              </Badge>
              <Badge variant="outline">
                {Math.round(result.file.size / 1024)} KB
              </Badge>
              {result.wasModified && <Badge>Modified</Badge>}
            </div>
            <p className="font-mono text-muted-foreground">
              alt="{result.alt}" • {result.file.type}
            </p>
          </div>
        </div>
      )}
    </div>
  )
}

export function ImageEditorDialogDemo() {
  const [open, setOpen] = React.useState(false)
  const [presetFile, setPresetFile] = React.useState<File | null>(null)
  const [result, setResult] = React.useState<ImageEditorResult | null>(null)

  const openEmpty = () => {
    setPresetFile(null)
    setOpen(true)
  }

  const openWithSample = async () => {
    const file = await createSampleImageFile("dialog-sample.png")
    setPresetFile(file)
    setOpen(true)
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2.5">
        <Button type="button" onClick={openWithSample}>
          <ImagePlus className="mr-2 h-4 w-4" />
          Open Dialog with Sample Image
        </Button>
        <Button type="button" variant="outline" onClick={openEmpty}>
          Open Empty Upload Dialog
        </Button>
      </div>

      {result && (
        <div className="flex items-center gap-3 rounded-lg border border-border bg-muted/30 p-3 text-xs">
          <img
            src={result.dataUrl}
            alt={result.alt}
            className="h-14 w-20 rounded border border-border object-contain bg-background"
          />
          <div>
            <p className="font-medium text-foreground">
              Inserted {result.width}×{result.height} PNG
            </p>
            <p className="text-muted-foreground">Alt: {result.alt}</p>
          </div>
        </div>
      )}

      <ImageEditorDialog
        open={open}
        onOpenChange={setOpen}
        initialFile={presetFile}
        onApply={(res) => {
          setResult(res)
          toast.success("Saved from dialog", {
            description: `${res.width}×${res.height} PNG ready.`,
          })
        }}
      />
    </div>
  )
}

const DEMO_MARKDOWN = `# Live Markdown Block

Write Markdown with **CodeMirror 6**, editor-scoped shortcuts, and embedded images.

- Press \`Mod+B\` / \`Mod+I\` inside the editor
- Click the **Image** toolbar button to crop or set a **Custom** ratio
- Math inline $E = mc^2$ and blocks:

\`\`\`ts
export function greet(name: string) {
  return \`Hello, \${name}!\`
}
\`\`\`
`

export function MarkdownEditorDemo() {
  const [value, setValue] = React.useState<MarkdownEditorValue>({
    content: DEMO_MARKDOWN,
    uploadedImages: [],
  })
  const [toolbar, setToolbar] = React.useState<ToolbarConfig>("all")
  const [showPreview, setShowPreview] = React.useState(true)

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <span className="text-xs font-medium text-muted-foreground">
            Toolbar:
          </span>
          {(["all", "simple", "minimal"] as const).map((preset) => (
            <Button
              key={preset}
              type="button"
              size="sm"
              variant={toolbar === preset ? "secondary" : "ghost"}
              className="h-7 px-2.5 text-xs capitalize"
              onClick={() => setToolbar(preset)}
            >
              {preset}
            </Button>
          ))}
        </div>

        <Button
          type="button"
          size="sm"
          variant="outline"
          className="h-7 text-xs"
          onClick={() => setShowPreview((p) => !p)}
        >
          {showPreview ? "Hide Typeset Preview" : "Show Typeset Preview"}
        </Button>
      </div>

      <div
        className={
          showPreview
            ? "grid grid-cols-1 gap-3 lg:grid-cols-2"
            : "grid grid-cols-1"
        }
      >
        <MarkdownEditor
          value={value}
          onChange={setValue}
          toolbar={toolbar}
          height={420}
          minHeight={360}
          onSave={(val) => {
            toast.success("onSave fired", {
              description: `${val.content.length} chars, ${val.uploadedImages.length} images.`,
            })
          }}
        />
        {showPreview && (
          <div className="h-[420px] overflow-y-auto rounded-xl border border-border bg-background p-5">
            <MarkdownPreview
              content={value.content}
              images={value.uploadedImages}
              font="sans"
              typeset
              showCodeLineNumbers
            />
          </div>
        )}
      </div>
    </div>
  )
}

export function CodeMirrorDemo() {
  const [code, setCode] = React.useState(
    `# CodeMirror 6 Wrapper\n\n- Line numbers enabled\n- Automatic light/dark theme via html.dark\n- Focused editor-only keybindings\n`
  )
  const [lineNumbers, setLineNumbers] = React.useState(true)
  const [wordWrap, setWordWrap] = React.useState(true)

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        <Button
          type="button"
          size="sm"
          variant={lineNumbers ? "secondary" : "outline"}
          className="h-7 text-xs"
          onClick={() => setLineNumbers((v) => !v)}
        >
          lineNumbers: {String(lineNumbers)}
        </Button>
        <Button
          type="button"
          size="sm"
          variant={wordWrap ? "secondary" : "outline"}
          className="h-7 text-xs"
          onClick={() => setWordWrap((v) => !v)}
        >
          wordWrap: {String(wordWrap)}
        </Button>
      </div>
      <CodeMirrorEditor
        value={code}
        onChange={setCode}
        bordered
        height={240}
        options={{ lineNumbers, wordWrap, fontSize: 14 }}
      />
    </div>
  )
}
