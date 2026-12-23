import { ArrowUpRight } from "lucide-react"
import { CodeSnippet } from "../components/code-snippet"
import { DocsSectionHeading } from "../components/props-table"
import { REGISTRY_BASE_URL } from "../docs-data"

export function RegistryPage() {
  return (
    <div>
      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
        <span>Docs</span>
        <span>/</span>
        <span className="text-foreground">Registry JSON</span>
      </div>

      <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground">
        Registry JSON
      </h1>
      <p className="mt-2 text-base text-muted-foreground">
        Static shadcn registry endpoints served with open CORS headers for CLI
        and programmatic consumption.
      </p>

      <DocsSectionHeading id="endpoints">Registry Endpoints</DocsSectionHeading>
      <div className="mt-4 overflow-hidden rounded-lg border border-border">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/40 text-xs font-medium text-muted-foreground">
              <th className="px-4 py-2.5">Item</th>
              <th className="px-4 py-2.5">Type</th>
              <th className="px-4 py-2.5">Endpoint</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border text-xs">
            <tr className="hover:bg-muted/20">
              <td className="px-4 py-3 font-medium text-foreground">
                Registry Index
              </td>
              <td className="px-4 py-3 font-mono text-muted-foreground">
                registry
              </td>
              <td className="px-4 py-3">
                <a
                  href="/r/registry.json"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-foreground underline underline-offset-4 hover:text-muted-foreground"
                >
                  {REGISTRY_BASE_URL}/r/registry.json
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </td>
            </tr>
            <tr className="hover:bg-muted/20">
              <td className="px-4 py-3 font-medium text-foreground">
                image-editor
              </td>
              <td className="px-4 py-3 font-mono text-muted-foreground">
                registry:block
              </td>
              <td className="px-4 py-3">
                <a
                  href="/r/image-editor.json"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-foreground underline underline-offset-4 hover:text-muted-foreground"
                >
                  {REGISTRY_BASE_URL}/r/image-editor.json
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </td>
            </tr>
            <tr className="hover:bg-muted/20">
              <td className="px-4 py-3 font-medium text-foreground">
                markdown-editor
              </td>
              <td className="px-4 py-3 font-mono text-muted-foreground">
                registry:block
              </td>
              <td className="px-4 py-3">
                <a
                  href="/r/markdown-editor.json"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-foreground underline underline-offset-4 hover:text-muted-foreground"
                >
                  {REGISTRY_BASE_URL}/r/markdown-editor.json
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <DocsSectionHeading id="schema">Registry Manifest</DocsSectionHeading>
      <p className="mt-3 text-sm text-muted-foreground">
        Generated with <code className="font-mono text-xs text-foreground">shadcn build</code>{" "}
        from <code className="font-mono text-xs text-foreground">registry.json</code> into{" "}
        <code className="font-mono text-xs text-foreground">public/r/*.json</code>:
      </p>
      <CodeSnippet
        filename="registry.json"
        language="json"
        code={`{
  "$schema": "https://ui.shadcn.com/schema/registry.json",
  "name": "bharath-ui",
  "homepage": "${REGISTRY_BASE_URL}",
  "items": [
    {
      "name": "image-editor",
      "type": "registry:block",
      "dependencies": ["lucide-react", "sonner"],
      "registryDependencies": [
        "badge", "button", "dialog", "input", "label", "spinner", "tooltip", "sonner"
      ]
    },
    {
      "name": "markdown-editor",
      "type": "registry:block",
      "dependencies": [
        "@codemirror/commands",
        "@codemirror/lang-markdown",
        "@codemirror/language",
        "@codemirror/search",
        "@codemirror/state",
        "@codemirror/view",
        "@lezer/highlight",
        "lucide-react",
        "sonner"
      ],
      "registryDependencies": [
        "badge", "button", "dialog", "input", "kbd", "label",
        "scroll-area", "separator", "spinner", "tooltip", "sonner",
        "${REGISTRY_BASE_URL}/r/image-editor.json"
      ]
    }
  ]
}`}
      />

      <DocsSectionHeading id="self-hosting">
        CORS &amp; Hosting
      </DocsSectionHeading>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        All <code className="font-mono text-xs text-foreground">/r/*</code> assets
        are served with <code className="font-mono text-xs text-foreground">Access-Control-Allow-Origin: *</code>{" "}
        and <code className="font-mono text-xs text-foreground">Content-Type: application/json; charset=utf-8</code>{" "}
        via <code className="font-mono text-xs text-foreground">vercel.json</code>.
      </p>
    </div>
  )
}
