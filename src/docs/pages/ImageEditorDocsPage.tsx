import { ArrowUpRight } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import {
  CodeSnippet,
  ComponentPreview,
  InstallTabs,
  PackageManagerCommand,
  Step,
  Steps,
} from "../components/code-snippet"
import {
  ImageEditorDialogDemo,
  ImageEditorStandaloneDemo,
} from "../components/docs-demos"
import { DocsSectionHeading, PropsTable } from "../components/props-table"
import {
  IMAGE_EDITOR_DIALOG_PROPS,
  IMAGE_EDITOR_PROPS,
  IMAGE_EDITOR_RESULT_FIELDS,
  REGISTRY_BASE_URL,
} from "../docs-data"

const STANDALONE_CODE = `import { useState } from "react"
import { ImageEditor, type ImageEditorResult } from "@/components/image-editor"

export function ImageCropper() {
  const [result, setResult] = useState<ImageEditorResult | null>(null)

  return (
    <ImageEditor
      defaultAspect="free"
      submitLabel="Export Output"
      onApply={(res) => {
        setResult(res)
        console.log(res.file, res.width, res.height, res.alt)
      }}
    />
  )
}`

const DIALOG_CODE = `import { useState } from "react"
import { ImageEditorDialog } from "@/components/image-editor"
import { Button } from "@/components/ui/button"

export function AvatarUploadButton() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <Button onClick={() => setOpen(true)}>Upload Image</Button>
      <ImageEditorDialog
        open={open}
        onOpenChange={setOpen}
        defaultAspect="1:1"
        onApply={async ({ file, alt }) => {
          console.log(file.name, alt)
        }}
      />
    </>
  )
}`

const CUSTOM_RATIO_CODE = `<ImageEditor
  defaultAspect="custom"
  defaultCustomRatio={{ width: 21, height: 9 }}
  aspectPresets={["free", "1:1", "4:3", "16:9", "custom"]}
  onApply={(res) => console.log(res)}
/>`

export function ImageEditorDocsPage() {
  return (
    <div>
      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
        <span>Docs</span>
        <span>/</span>
        <span>Components</span>
        <span>/</span>
        <span className="text-foreground">Image Editor</span>
      </div>

      <div className="mt-3 flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-3xl font-semibold tracking-tight text-foreground">
              Image Editor
            </h1>
            <Badge variant="secondary" className="font-mono text-[11px]">
              registry:block
            </Badge>
          </div>
          <p className="mt-2 text-base text-muted-foreground">
            Interactive crop, preset &amp; custom aspect ratio (W:H), rotate,
            flip, paste, and drag-and-drop image editor in standalone and dialog
            modes.
          </p>
        </div>
        <a
          href="/r/image-editor.json"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 rounded-md border border-border bg-muted/40 px-2.5 py-1.5 font-mono text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <span>image-editor.json</span>
          <ArrowUpRight className="h-3 w-3" />
        </a>
      </div>

      <DocsSectionHeading id="preview">Preview</DocsSectionHeading>
      <ComponentPreview
        preview={<ImageEditorStandaloneDemo />}
        code={STANDALONE_CODE}
        filename="components/image-cropper.tsx"
        language="tsx"
      />

      <DocsSectionHeading id="installation">Installation</DocsSectionHeading>
      <InstallTabs
        cliContent={
          <div>
            <p className="text-sm text-muted-foreground">
              Install via the <code className="font-mono text-xs text-foreground">@bharath-ui</code>{" "}
              namespace or direct registry URL:
            </p>
            <PackageManagerCommand command="shadcn@latest add @bharath-ui/image-editor" />
            <PackageManagerCommand
              command={`shadcn@latest add ${REGISTRY_BASE_URL}/r/image-editor.json`}
            />
          </div>
        }
        manualContent={
          <div className="mt-2">
            <Steps>
              <Step title="Install dependencies and shadcn primitives">
                <CodeSnippet
                  language="bash"
                  lineNumbers={false}
                  code={`npm install lucide-react sonner
npx shadcn@latest add badge button dialog input label spinner tooltip sonner`}
                />
              </Step>
              <Step title="Copy module files into src/components/image-editor/">
                <CodeSnippet
                  language="text"
                  lineNumbers={false}
                  code={`src/components/image-editor/
├── types.ts
├── canvas-utils.ts
├── image-crop-canvas.tsx
├── image-editor.tsx
├── image-editor-dialog.tsx
└── index.ts`}
                />
              </Step>
            </Steps>
          </div>
        }
      />

      <DocsSectionHeading id="usage">Usage</DocsSectionHeading>
      <CodeSnippet
        filename="app/editor.tsx"
        language="tsx"
        code={`import { ImageEditor, ImageEditorDialog } from "@/components/image-editor"

// Inline standalone editor
<ImageEditor onApply={(res) => uploadFile(res.file)} />

// Modal dialog editor
<ImageEditorDialog open={open} onOpenChange={setOpen} onApply={(res) => insert(res)} />`}
      />

      <DocsSectionHeading id="examples">Examples</DocsSectionHeading>

      <DocsSectionHeading id="custom-ratio" as="h3">
        Custom Aspect Ratio
      </DocsSectionHeading>
      <p className="mt-2 text-sm text-muted-foreground">
        Pre-select <code className="font-mono text-xs text-foreground">defaultAspect="custom"</code>{" "}
        with an initial <code className="font-mono text-xs text-foreground">defaultCustomRatio</code>.
        Users can adjust both width and height ratios live in the toolbar.
      </p>
      <CodeSnippet
        filename="custom-ratio.tsx"
        language="tsx"
        code={CUSTOM_RATIO_CODE}
      />

      <DocsSectionHeading id="dialog-mode" as="h3">
        Dialog Mode
      </DocsSectionHeading>
      <p className="mt-2 text-sm text-muted-foreground">
        Wrap your trigger with <code className="font-mono text-xs text-foreground">ImageEditorDialog</code>.
        The modal resizes automatically based on loaded dimensions or opens in a
        drop/paste upload state when <code className="font-mono text-xs text-foreground">initialFile</code>{" "}
        is omitted.
      </p>
      <ComponentPreview
        preview={<ImageEditorDialogDemo />}
        code={DIALOG_CODE}
        filename="avatar-upload-button.tsx"
        language="tsx"
      />

      <DocsSectionHeading id="api-reference">API Reference</DocsSectionHeading>

      <DocsSectionHeading id="image-editor-props" as="h3">
        ImageEditorProps
      </DocsSectionHeading>
      <PropsTable rows={IMAGE_EDITOR_PROPS} />

      <DocsSectionHeading id="image-editor-dialog-props" as="h3">
        ImageEditorDialogProps
      </DocsSectionHeading>
      <p className="mt-1 text-xs text-muted-foreground">
        Extends <code className="font-mono">ImageEditorProps</code> (excluding{" "}
        <code className="font-mono">showHeader</code> and{" "}
        <code className="font-mono">onCancel</code>) with modal state props:
      </p>
      <PropsTable rows={IMAGE_EDITOR_DIALOG_PROPS} />

      <DocsSectionHeading id="image-editor-result" as="h3">
        ImageEditorResult
      </DocsSectionHeading>
      <PropsTable rows={IMAGE_EDITOR_RESULT_FIELDS} />
    </div>
  )
}
