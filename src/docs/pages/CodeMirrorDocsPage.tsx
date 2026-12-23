import {
  CodeSnippet,
  ComponentPreview,
  PackageManagerCommand,
} from "../components/code-snippet"
import { CodeMirrorDemo } from "../components/docs-demos"
import { DocsSectionHeading, PropsTable } from "../components/props-table"
import {
  CODEMIRROR_PROPS,
  CODEMIRROR_REF_METHODS,
  REGISTRY_BASE_URL,
} from "../docs-data"

const DEMO_CODE = `import { useState } from "react"
import { CodeMirrorEditor } from "@/components/codemirror-editor"

export function SimpleEditor() {
  const [value, setValue] = useState("# Hello CodeMirror 6")

  return (
    <CodeMirrorEditor
      value={value}
      onChange={setValue}
      bordered
      height={240}
      options={{ lineNumbers: true, wordWrap: true, fontSize: 14 }}
    />
  )
}`

export function CodeMirrorDocsPage() {
  return (
    <div>
      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
        <span>Docs</span>
        <span>/</span>
        <span>Components</span>
        <span>/</span>
        <span className="text-foreground">CodeMirror Editor</span>
      </div>

      <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground">
        CodeMirror Editor
      </h1>
      <p className="mt-2 text-base text-muted-foreground">
        Low-level CodeMirror 6 Markdown editor primitive included in{" "}
        <code className="font-mono text-sm">@bharath-ui/markdown-editor</code>.
      </p>

      <DocsSectionHeading id="preview">Preview</DocsSectionHeading>
      <ComponentPreview
        preview={<CodeMirrorDemo />}
        code={DEMO_CODE}
        filename="simple-editor.tsx"
        language="tsx"
      />

      <DocsSectionHeading id="installation">Installation</DocsSectionHeading>
      <p className="mt-3 text-sm text-muted-foreground">
        Bundled automatically inside the Markdown Editor block:
      </p>
      <PackageManagerCommand
        command={`shadcn@latest add ${REGISTRY_BASE_URL}/r/markdown-editor.json`}
      />

      <DocsSectionHeading id="usage">Usage</DocsSectionHeading>
      <CodeSnippet filename="simple-editor.tsx" language="tsx" code={DEMO_CODE} />

      <DocsSectionHeading id="theme-sync">
        Automatic Theme Sync
      </DocsSectionHeading>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        With <code className="font-mono text-xs text-foreground">theme="auto"</code>{" "}
        (default), <code className="font-mono text-xs text-foreground">CodeMirrorEditor</code>{" "}
        observes <code className="font-mono text-xs text-foreground">document.documentElement.classList.contains("dark")</code>{" "}
        using a <code className="font-mono text-xs text-foreground">MutationObserver</code>,
        so it works seamlessly with next-themes, custom ThemeProviders, or plain
        Tailwind CSS dark mode without external context coupling.
      </p>

      <DocsSectionHeading id="api-reference">API Reference</DocsSectionHeading>

      <DocsSectionHeading id="codemirror-props" as="h3">
        CodeMirrorEditorProps
      </DocsSectionHeading>
      <PropsTable rows={CODEMIRROR_PROPS} />

      <DocsSectionHeading id="codemirror-ref" as="h3">
        CodeMirrorEditorRef
      </DocsSectionHeading>
      <PropsTable rows={CODEMIRROR_REF_METHODS} />
    </div>
  )
}
