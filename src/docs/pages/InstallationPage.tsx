import {
  CodeSnippet,
  PackageManagerCommand,
  Step,
  Steps,
} from "../components/code-snippet"
import { DocsSectionHeading } from "../components/props-table"
import { REGISTRY_BASE_URL } from "../docs-data"

export function InstallationPage() {
  return (
    <div>
      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
        <span>Docs</span>
        <span>/</span>
        <span className="text-foreground">Installation</span>
      </div>

      <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground">
        Installation
      </h1>
      <p className="mt-2 text-base text-muted-foreground">
        Configure the <code className="font-mono text-sm">@bharath-ui</code>{" "}
        registry namespace or install blocks directly with the shadcn CLI.
      </p>

      <DocsSectionHeading id="prerequisites">Prerequisites</DocsSectionHeading>
      <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-muted-foreground">
        <li>React 18 or 19 with TypeScript enabled</li>
        <li>
          Tailwind CSS v4 and shadcn/ui initialized (
          <code className="font-mono text-xs text-foreground">components.json</code>)
        </li>
        <li>
          Path alias <code className="font-mono text-xs text-foreground">@/*</code>{" "}
          matching your <code className="font-mono text-xs text-foreground">components.json</code>
        </li>
      </ul>

      <DocsSectionHeading id="namespace-setup">
        Add @bharath-ui Namespace
      </DocsSectionHeading>
      <div className="mt-5">
        <Steps>
          <Step title="Configure components.json">
            <p className="mb-2">
              Add the <code className="font-mono text-xs text-foreground">@bharath-ui</code>{" "}
              namespace under <code className="font-mono text-xs text-foreground">registries</code>:
            </p>
            <CodeSnippet
              filename="components.json"
              language="json"
              code={`{
  "$schema": "https://ui.shadcn.com/schema.json",
  "aliases": {
    "components": "@/components",
    "utils": "@/lib/utils",
    "ui": "@/components/ui",
    "lib": "@/lib",
    "hooks": "@/hooks"
  },
  "registries": {
    "@bharath-ui": "${REGISTRY_BASE_URL}/r/{name}.json"
  }
}`}
            />
          </Step>

          <Step title="Install the blocks">
            <p className="mb-2">
              Add either block with the <code className="font-mono text-xs text-foreground">shadcn</code> CLI:
            </p>
            <PackageManagerCommand command="shadcn@latest add @bharath-ui/image-editor" />
            <PackageManagerCommand command="shadcn@latest add @bharath-ui/markdown-editor" />
          </Step>
        </Steps>
      </div>

      <DocsSectionHeading id="direct-url-install">
        Install Without Config
      </DocsSectionHeading>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        Or install directly from the registry URL without modifying{" "}
        <code className="font-mono text-xs text-foreground">components.json</code>.
        Installing <code className="font-mono text-xs text-foreground">markdown-editor</code>{" "}
        automatically resolves <code className="font-mono text-xs text-foreground">image-editor</code>:
      </p>
      <PackageManagerCommand
        command={`shadcn@latest add ${REGISTRY_BASE_URL}/r/markdown-editor.json`}
      />

      <DocsSectionHeading id="toaster-provider">
        Toaster Setup
      </DocsSectionHeading>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        Both blocks use Sonner toasts for upload, clipboard, validation, and
        save notifications. Mount <code className="font-mono text-xs text-foreground">&lt;Toaster /&gt;</code>{" "}
        near your application root:
      </p>
      <CodeSnippet
        filename="src/main.tsx"
        language="tsx"
        code={`import { Toaster } from "@/components/ui/sonner"

export function AppRoot({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <Toaster richColors closeButton />
    </>
  )
}`}
      />

      <DocsSectionHeading id="path-aliases">Path Aliases</DocsSectionHeading>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        Registry components import primitives from{" "}
        <code className="font-mono text-xs text-foreground">@/components/...</code>{" "}
        and utilities from <code className="font-mono text-xs text-foreground">@/lib/utils</code>.
        Skip passing <code className="font-mono text-xs text-foreground">-o</code>{" "}
        if you already customized local UI primitives like{" "}
        <code className="font-mono text-xs text-foreground">sonner.tsx</code>.
      </p>
    </div>
  )
}
