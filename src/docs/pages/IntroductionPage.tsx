import * as React from "react"
import { ArrowRight, Code2, Image, Layers, Terminal } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { CodeSnippet, PackageManagerCommand } from "../components/code-snippet"
import {
  ImageEditorStandaloneDemo,
  MarkdownEditorDemo,
} from "../components/docs-demos"
import { DocsSectionHeading } from "../components/props-table"
import { REGISTRY_BASE_URL, type DocRoute } from "../docs-data"

export function IntroductionPage({
  onNavigate,
}: {
  onNavigate: (route: DocRoute) => void
}) {
  const [showcase, setShowcase] = React.useState<"markdown" | "image">("markdown")

  return (
    <div>
      {/* Editorial Hero matching ui.shadcn.com */}
      <section className="pb-10">
        <button
          type="button"
          onClick={() => onNavigate("/docs/components/image-editor")}
          className="inline-flex items-center gap-2 rounded-full border border-border bg-muted/40 px-3 py-1 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          <span>Custom W:H Image Cropper &amp; CodeMirror Markdown Block</span>
          <ArrowRight className="h-3 w-3" />
        </button>

        <h1 className="mt-5 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
          Authoring blocks you actually own.
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          A curated shadcn/ui registry for rich interactive editing. Built on
          CodeMirror 6, HTML5 Canvas, and Tailwind CSS — install cleanly into
          your repository and customize every line.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Button
            size="sm"
            className="h-9 px-4"
            onClick={() => onNavigate("/docs/installation")}
          >
            Get Started
          </Button>
          <Button
            size="sm"
            variant="outline"
            className="h-9 px-4"
            onClick={() => onNavigate("/docs/components/markdown-editor")}
          >
            Browse Components
          </Button>
        </div>
      </section>

      {/* Live Interactive Showcase on Homepage */}
      <section className="my-2">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-border">
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => setShowcase("markdown")}
              className={cn(
                "-mb-px border-b-2 pb-2.5 text-sm font-medium transition-colors",
                showcase === "markdown"
                  ? "border-foreground text-foreground"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              )}
            >
              Markdown Editor
            </button>
            <button
              type="button"
              onClick={() => setShowcase("image")}
              className={cn(
                "-mb-px border-b-2 pb-2.5 text-sm font-medium transition-colors",
                showcase === "image"
                  ? "border-foreground text-foreground"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              )}
            >
              Image Editor
            </button>
          </div>
          <button
            type="button"
            onClick={() =>
              onNavigate(
                showcase === "markdown"
                  ? "/docs/components/markdown-editor"
                  : "/docs/components/image-editor"
              )
            }
            className="mb-2 inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-foreground"
          >
            <span>Open full docs</span>
            <ArrowRight className="h-3 w-3" />
          </button>
        </div>

        <div className="docs-stage-grid overflow-hidden rounded-xl border border-border bg-background p-4 sm:p-5">
          {showcase === "markdown" ? (
            <MarkdownEditorDemo />
          ) : (
            <ImageEditorStandaloneDemo />
          )}
        </div>
      </section>

      <DocsSectionHeading id="overview">Overview</DocsSectionHeading>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        Unlike black-box npm packages that force fixed themes or bloat your
        bundle, <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs text-foreground">@bharath-ui</code>{" "}
        distributes open TypeScript source files through the standard{" "}
        <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs text-foreground">shadcn</code>{" "}
        CLI. Every dependency, UI primitive, and prop interface lands directly
        inside your <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs text-foreground">src/components/</code> folder.
      </p>

      <DocsSectionHeading id="available-blocks">
        Available Blocks
      </DocsSectionHeading>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <button
          type="button"
          onClick={() => onNavigate("/docs/components/image-editor")}
          className="group rounded-xl border border-border bg-card/50 p-5 text-left transition-colors hover:border-foreground/30 hover:bg-accent/40"
        >
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-md border border-border bg-background">
              <Image className="h-4 w-4" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-foreground">
                Image Editor
              </h3>
              <p className="font-mono text-[11px] text-muted-foreground">
                @bharath-ui/image-editor
              </p>
            </div>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
            Interactive canvas cropper with 8 drag handles, Free / 1:1 / 4:3 /
            16:9 / Custom W:H aspect ratios, 90° rotation, flips, paste/drop, and
            dialog mode.
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate("/docs/components/markdown-editor")}
          className="group rounded-xl border border-border bg-card/50 p-5 text-left transition-colors hover:border-foreground/30 hover:bg-accent/40"
        >
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-md border border-border bg-background">
              <Code2 className="h-4 w-4" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-foreground">
                Markdown Editor
              </h3>
              <p className="font-mono text-[11px] text-muted-foreground">
                @bharath-ui/markdown-editor
              </p>
            </div>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
            CodeMirror 6 Markdown editor with configurable toolbar presets,
            editor-scoped shortcuts, smart list continuation, link dialog, and
            Image Editor integration.
          </p>
        </button>
      </div>

      <DocsSectionHeading id="quick-start">Quick Start</DocsSectionHeading>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        Configure the <code className="font-mono text-xs text-foreground">@bharath-ui</code>{" "}
        namespace once or install directly from the URL:
      </p>
      <CodeSnippet
        filename="components.json"
        language="json"
        lineNumbers={false}
        code={`{
  "registries": {
    "@bharath-ui": "${REGISTRY_BASE_URL}/r/{name}.json"
  }
}`}
      />
      <PackageManagerCommand command="shadcn@latest add @bharath-ui/markdown-editor" />

      <DocsSectionHeading id="design-principles">
        Design Principles
      </DocsSectionHeading>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-border p-4">
          <div className="flex items-center gap-2 text-sm font-medium text-foreground">
            <Terminal className="h-4 w-4 text-muted-foreground" />
            Open Code Ownership
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
            Edit shortcuts, toolbar presets, or canvas ratios right in your own
            codebase without forking upstream packages.
          </p>
        </div>
        <div className="rounded-xl border border-border p-4">
          <div className="flex items-center gap-2 text-sm font-medium text-foreground">
            <Layers className="h-4 w-4 text-muted-foreground" />
            Theme &amp; Storage Agnostic
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
            CodeMirror syncs with <code className="font-mono">html.dark</code>{" "}
            automatically, and image uploads default to offline data URIs unless{" "}
            <code className="font-mono">onImageUpload</code> is provided.
          </p>
        </div>
      </div>
    </div>
  )
}
