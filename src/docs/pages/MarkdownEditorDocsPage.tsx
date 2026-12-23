import { Badge } from "@/components/ui/badge"
import { Kbd } from "@/components/ui/kbd"
import {
  CodeSnippet,
  ComponentPreview,
  InstallTabs,
  PackageManagerCommand,
} from "../components/code-snippet"
import { MarkdownEditorDemo } from "../components/docs-demos"
import { DocsSectionHeading, PropsTable } from "../components/props-table"
import {
  KEYBOARD_SHORTCUTS,
  MARKDOWN_EDITOR_PROPS,
  REGISTRY_BASE_URL,
} from "../docs-data"

const DEMO_CODE = `import { useState } from "react"
import { MarkdownEditor, type MarkdownEditorValue } from "@/components/markdown"

export function NoteEditor() {
  const [value, setValue] = useState<MarkdownEditorValue>({
    content: "# Hello World\\n\\nWrite Markdown with **CodeMirror 6**.",
    uploadedImages: [],
  })

  return (
    <MarkdownEditor
      value={value}
      onChange={setValue}
      toolbar="all"
      height={420}
      onSave={(next) => {
        console.log("Saved:", next.content.length, "chars")
      }}
    />
  )
}`

const UPLOAD_CODE = `<MarkdownEditor
  value={value}
  onChange={setValue}
  onImageUpload={async (file) => {
    const body = new FormData()
    body.append("file", file)
    const res = await fetch("/api/upload", { method: "POST", body })
    const { fileId, url } = await res.json()

    return {
      fileId,
      url,
      originalFileName: file.name,
      size: file.size,
      contentType: file.type,
      uploadedAt: new Date().toISOString(),
    }
  }}
/>`

export function MarkdownEditorDocsPage() {
  return (
    <div>
      <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
        <span>Docs</span>
        <span>/</span>
        <span>Components</span>
        <span>/</span>
        <span className="text-foreground">Markdown Editor</span>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2.5">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          Markdown Editor
        </h1>
        <Badge variant="secondary">registry:block</Badge>
      </div>
      <p className="mt-2 text-base text-muted-foreground">
        Lightweight CodeMirror 6 Markdown editor with configurable toolbars,
        editor-scoped shortcuts, smart list continuation, link dialog, and
        integrated <code className="font-mono text-sm">ImageEditorDialog</code>.
      </p>

      <DocsSectionHeading id="preview">Preview</DocsSectionHeading>
      <ComponentPreview
        preview={<MarkdownEditorDemo />}
        code={DEMO_CODE}
        filename="note-editor.tsx"
      />

      <DocsSectionHeading id="installation">Installation</DocsSectionHeading>
      <InstallTabs
        cliContent={
          <div>
            <p className="text-sm text-muted-foreground">
              Installing <code className="font-mono text-xs text-foreground">markdown-editor</code>{" "}
              automatically pulls <code className="font-mono text-xs text-foreground">image-editor</code>{" "}
              and required CodeMirror packages:
            </p>
            <PackageManagerCommand command="shadcn@latest add @bharath-ui/markdown-editor" />
            <PackageManagerCommand
              command={`shadcn@latest add ${REGISTRY_BASE_URL}/r/markdown-editor.json`}
            />
          </div>
        }
        manualContent={
          <div className="space-y-4">
            <div>
              <p className="text-sm font-medium text-foreground">
                1. Install CodeMirror 6 and UI dependencies
              </p>
              <CodeSnippet
                language="bash"
                code={`npm install @codemirror/commands @codemirror/lang-markdown @codemirror/language @codemirror/search @codemirror/state @codemirror/view @lezer/highlight lucide-react sonner
npx shadcn@latest add badge button dialog input kbd label scroll-area separator spinner tooltip sonner`}
              />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">
                2. Install <code className="font-mono text-xs">image-editor</code> and copy Markdown files
              </p>
              <CodeSnippet
                language="text"
                code={`src/components/
├── codemirror-editor.tsx
└── markdown/
    ├── index.ts
    ├── types.ts
    ├── markdown-config.ts
    ├── toolbar-action.tsx
    ├── markdown-toolbar.tsx
    ├── markdown-status-bar.tsx
    ├── markdown-editor.tsx
    ├── dialogs/
    │   ├── link-dialog.tsx
    │   └── session-images-dialog.tsx
    └── utils/
        ├── image-tracker.ts
        └── list-continuation.ts`}
              />
            </div>
          </div>
        }
      />

      <DocsSectionHeading id="usage">Usage</DocsSectionHeading>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        Use controlled mode with <code className="font-mono text-xs text-foreground">MarkdownEditorValue</code>{" "}
        to track both text and embedded image metadata, or bind a plain string
        via <code className="font-mono text-xs text-foreground">defaultValue</code>{" "}
        + <code className="font-mono text-xs text-foreground">onContentChange</code>.
      </p>
      <CodeSnippet filename="controlled-usage.tsx" code={DEMO_CODE} />

      <DocsSectionHeading id="toolbar-presets">
        Toolbar Presets
      </DocsSectionHeading>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        Configure the toolbar using presets or pick exact groups/action IDs:
      </p>
      <CodeSnippet
        filename="toolbar-config.tsx"
        code={`// Built-in presets
<MarkdownEditor toolbar="all" />
<MarkdownEditor toolbar="simple" />
<MarkdownEditor toolbar="minimal" />
<MarkdownEditor toolbar={false} />

// Custom group or individual action selection
<MarkdownEditor toolbar={["heading", "bold", "italic", "code-block", "link", "image"]} />`}
      />

      <DocsSectionHeading id="image-handling">Image Handling</DocsSectionHeading>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        By default, images added via the toolbar, drag-and-drop, or clipboard
        paste open <code className="font-mono text-xs text-foreground">ImageEditorDialog</code>{" "}
        and embed locally as offline data URIs tracked inside{" "}
        <code className="font-mono text-xs text-foreground">uploadedImages</code>.
        Pass <code className="font-mono text-xs text-foreground">onImageUpload</code>{" "}
        to store files on your backend or object storage instead:
      </p>
      <CodeSnippet filename="remote-upload.tsx" code={UPLOAD_CODE} />

      <DocsSectionHeading id="keyboard-shortcuts">
        Keyboard Shortcuts
      </DocsSectionHeading>
      <p className="mt-3 text-sm text-muted-foreground">
        All formatting shortcuts are registered inside CodeMirror&apos;s{" "}
        <code className="font-mono text-xs text-foreground">keymap</code> so they
        only fire while the editor is focused.
      </p>
      <div className="my-4 overflow-hidden rounded-lg border border-border">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/50 text-xs font-medium text-muted-foreground">
              <th className="px-3.5 py-2.5">Action</th>
              <th className="px-3.5 py-2.5">Shortcut</th>
              <th className="px-3.5 py-2.5">Scope</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border text-xs">
            {KEYBOARD_SHORTCUTS.map((row) => (
              <tr key={row.action} className="hover:bg-muted/20">
                <td className="px-3.5 py-2 font-medium text-foreground">
                  {row.action}
                </td>
                <td className="px-3.5 py-2">
                  <Kbd>{row.keys}</Kbd>
                </td>
                <td className="px-3.5 py-2 text-muted-foreground">{row.scope}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <DocsSectionHeading id="api-reference">API Reference</DocsSectionHeading>

      <DocsSectionHeading id="markdown-editor-props" as="h3">
        MarkdownEditorProps
      </DocsSectionHeading>
      <PropsTable rows={MARKDOWN_EDITOR_PROPS} />

      <DocsSectionHeading id="value-types" as="h3">
        Value &amp; Stats Types
      </DocsSectionHeading>
      <CodeSnippet
        filename="src/components/markdown/types.ts"
        code={`export interface UploadedImage {
  fileId: string
  url: string
  originalFileName: string
  size: number
  contentType: string
  uploadedAt: string
}

export interface MarkdownEditorValue {
  content: string
  uploadedImages: UploadedImage[]
}

export interface MarkdownEditorStats {
  lines: number
  words: number
  chars: number
  referencedCount: number
  unusedCount: number
  totalImages: number
}`}
      />
    </div>
  )
}
