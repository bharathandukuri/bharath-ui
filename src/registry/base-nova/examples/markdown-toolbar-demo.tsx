"use client"

import * as React from "react"
import {
  ImageEditorDialog,
  type ImageEditorResult,
} from "@/registry/base-nova/components/image-editor"
import {
  MarkdownPreview,
  toggleTaskAtLine,
} from "@/registry/base-nova/components/markdown-preview"
import {
  LinkDialog,
  MarkdownStatusBar,
  MarkdownToolbar,
  SessionImagesDialog,
  assetUrl,
  fileToUploadedImage,
  useTextareaMarkdownAdapter,
  type ToolbarConfig,
  type UploadedImage,
} from "@/registry/base-nova/components/markdown-toolbar"
import { Button } from "@/registry/base-nova/ui/button"
import { Textarea } from "@/registry/base-nova/ui/textarea"

const INITIAL_MARKDOWN = `# Editor-Agnostic Toolbar

This example wires \`MarkdownToolbar\` to a plain \`<Textarea />\` using \`useTextareaMarkdownAdapter\`.
Swap in CodeMirror, Monaco, or TipTap by implementing \`MarkdownEditorAdapter\`.

- [x] Press \`Mod+B\` / \`Mod+I\` inside the textarea
- [ ] Press \`Enter\` on a list item for automatic continuation
- [ ] Click the **Image** button to crop and insert an \`asset:\` image

> [!NOTE] Bring Your Own Editor
> Zero editor packages are bundled in \`markdown-toolbar\`.
`

export default function MarkdownToolbarDemo() {
  const textareaRef = React.useRef<HTMLTextAreaElement>(null)
  const [content, setContent] = React.useState(INITIAL_MARKDOWN)
  const [images, setImages] = React.useState<UploadedImage[]>([])
  const [preset, setPreset] = React.useState<ToolbarConfig>("all")
  const [linkOpen, setLinkOpen] = React.useState(false)
  const [imageOpen, setImageOpen] = React.useState(false)
  const [sessionOpen, setSessionOpen] = React.useState(false)

  const { adapter, stats, onChange, textareaProps } =
    useTextareaMarkdownAdapter({
      ref: textareaRef,
      value: content,
      onChange: setContent,
      images,
      onOpenLink: () => setLinkOpen(true),
      onOpenImage: () => setImageOpen(true),
    })

  const handleImageApply = async (result: ImageEditorResult) => {
    const uploaded = await fileToUploadedImage(result.file)
    setImages((prev) => [...prev, uploaded])
    adapter.insertText(`\n![${result.alt}](${assetUrl(uploaded.fileId)})\n`)
  }

  return (
    <div className="w-full space-y-3">
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="text-xs text-muted-foreground">Preset:</span>
        {(["all", "simple", "minimal"] as const).map((p) => (
          <Button
            key={p}
            type="button"
            size="xs"
            variant={preset === p ? "secondary" : "outline"}
            className="capitalize"
            onClick={() => setPreset(p)}
          >
            {p}
          </Button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
        <div className="flex h-[380px] flex-col overflow-hidden rounded-lg border bg-card">
          <MarkdownToolbar
            adapter={adapter}
            toolbar={preset}
            sessionImageCount={images.length}
            onOpenLinkDialog={() => setLinkOpen(true)}
            onOpenImageDialog={() => setImageOpen(true)}
            onOpenSessionImagesDialog={() => setSessionOpen(true)}
          />
          <Textarea
            ref={textareaRef}
            value={content}
            onChange={(e) => onChange(e.target.value)}
            {...textareaProps}
            placeholder="Write Markdown here..."
            className="min-h-0 flex-1 resize-none rounded-none border-0 bg-transparent p-3 font-mono text-xs leading-relaxed shadow-none focus-visible:ring-0"
          />
          <MarkdownStatusBar
            stats={stats}
            onOpenSessionImages={() => setSessionOpen(true)}
          />
        </div>

        <div className="h-[380px] overflow-hidden rounded-lg border bg-background">
          <MarkdownPreview
            content={content}
            images={images}
            compact
            onToggleTask={(line) =>
              setContent((prev) => toggleTaskAtLine(prev, line))
            }
          />
        </div>
      </div>

      <LinkDialog
        open={linkOpen}
        onOpenChange={setLinkOpen}
        initialText={adapter.getSelectedText()}
        onSubmit={(md) => adapter.insertText(md)}
      />

      <ImageEditorDialog
        open={imageOpen}
        onOpenChange={setImageOpen}
        onApply={handleImageApply}
      />

      <SessionImagesDialog
        open={sessionOpen}
        onOpenChange={setSessionOpen}
        content={content}
        images={images}
        onInsertImage={(md) => adapter.insertText(`\n${md}\n`)}
        onDeleteImage={(id) =>
          setImages((prev) => prev.filter((img) => img.fileId !== id))
        }
      />
    </div>
  )
}
