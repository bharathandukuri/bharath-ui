import { ArrowRight, Code2, Image, Terminal, Workflow } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { PackageManagerCommand, CodeSnippet } from "../components/code-snippet"
import { DocsSectionHeading } from "../components/props-table"
import { REGISTRY_BASE_URL, type DocRoute } from "../docs-data"

export function IntroductionPage({
  onNavigate,
}: {
  onNavigate: (route: DocRoute) => void
}) {
  return (
    <div>
      <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
        <span>Docs</span>
        <span>/</span>
        <span className="text-foreground">Introduction</span>
      </div>

      <h1 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        bharath-ui
      </h1>
      <p className="mt-3 text-base leading-relaxed text-muted-foreground sm:text-lg">
        Reusable, composable rich-authoring blocks built on React, Tailwind CSS,
        and shadcn/ui primitives. Distributed as open-code registry items so you
        own every line in your project.
      </p>

      <div className="mt-6 flex flex-wrap gap-3">
        <Button onClick={() => onNavigate("/docs/components/markdown-editor")}>
          Explore Components
          <ArrowRight className="ml-1.5 h-4 w-4" />
        </Button>
        <Button
          variant="outline"
          onClick={() => onNavigate("/docs/installation")}
        >
          Installation Guide
        </Button>
      </div>

      <DocsSectionHeading id="overview">Overview</DocsSectionHeading>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        Instead of installing opaque npm wrappers with locked styles and heavy
        bundle assumptions, <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs text-foreground">@bharath-ui</code>{' '}
        installs directly into your <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs text-foreground">src/components/</code>{' '}
        directory via the <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs text-foreground">shadcn</code> CLI.
        Dependencies, base UI primitives, and TypeScript types are wired
        automatically.
      </p>

      <DocsSectionHeading id="available-blocks">
        Available Blocks
      </DocsSectionHeading>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <button
          type="button"
          onClick={() => onNavigate("/docs/components/image-editor")}
          className="group rounded-xl border border-border bg-card p-5 text-left transition-colors hover:border-foreground/30 hover:bg-muted/30"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-background">
                <Image className="h-4 w-4 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Image Editor</h3>
                <span className="font-mono text-[11px] text-muted-foreground">
                  @bharath-ui/image-editor
                </span>
              </div>
            </div>
            <Badge variant="secondary">block</Badge>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
            Interactive canvas cropper with 8 resize handles, presets (Free,
            1:1, 4:3, 16:9), custom W:H ratios, 90° rotation, flips, paste/drop,
            and standalone or dialog modes.
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate("/docs/components/markdown-editor")}
          className="group rounded-xl border border-border bg-card p-5 text-left transition-colors hover:border-foreground/30 hover:bg-muted/30"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-background">
                <Code2 className="h-4 w-4 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Markdown Editor</h3>
                <span className="font-mono text-[11px] text-muted-foreground">
                  @bharath-ui/markdown-editor
                </span>
              </div>
            </div>
            <Badge variant="secondary">block</Badge>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
            CodeMirror 6 Markdown editor with line numbers, configurable
            toolbars, editor-scoped shortcuts, list continuation, link dialog,
            and built-in Image Editor integration.
          </p>
        </button>
      </div>

      <DocsSectionHeading id="quick-start">Quick Start</DocsSectionHeading>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        Install either block directly from the registry URL — or configure the{" "}
        <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs text-foreground">
          @bharath-ui
        </code>{" "}
        namespace in <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs text-foreground">components.json</code>.
      </p>
      <PackageManagerCommand
        command={`shadcn@latest add ${REGISTRY_BASE_URL}/r/markdown-editor.json`}
      />
      <CodeSnippet
        filename="components.json"
        code={`{
  "registries": {
    "@bharath-ui": "${REGISTRY_BASE_URL}/r/{name}.json"
  }
}`}
      />

      <DocsSectionHeading id="design-principles">
        Design Principles
      </DocsSectionHeading>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="rounded-lg border border-border p-4">
          <div className="flex items-center gap-2 text-sm font-medium text-foreground">
            <Terminal className="h-4 w-4 text-primary" />
            Zero Vendor Lock-In
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
            All component source files live in your repository. Adjust crop
            presets, CodeMirror themes, or toolbar actions freely.
          </p>
        </div>
        <div className="rounded-lg border border-border p-4">
          <div className="flex items-center gap-2 text-sm font-medium text-foreground">
            <Workflow className="h-4 w-4 text-primary" />
            Composable &amp; Decoupled
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
            CodeMirror automatically detects <code className="font-mono">html.dark</code>{' '}
            without requiring a specific app ThemeProvider, and image upload
            defaults to offline data URIs unless you pass <code className="font-mono">onImageUpload</code>.
          </p>
        </div>
      </div>
    </div>
  )
}
