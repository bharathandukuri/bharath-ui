import { DocsSectionHeading } from "../components/props-table"
import { CodeSnippet, PackageManagerCommand } from "../components/code-snippet"
import { REGISTRY_BASE_URL } from "../docs-data"

export function InstallationPage() {
  return (
    <div>
      <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
        <span>Docs</span>
        <span>/</span>
        <span className="text-foreground">Installation</span>
      </div>

      <h1 className="mt-3 text-3xl font-bold tracking-tight text-foreground">
        Installation
      </h1>
      <p className="mt-2 text-base text-muted-foreground">
        Configure the <code className="font-mono">@bharath-ui</code> registry
        namespace or install blocks directly using the shadcn CLI.
      </p>

      <DocsSectionHeading id="prerequisites">Prerequisites</DocsSectionHeading>
      <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-muted-foreground">
        <li>React 18 or 19 with TypeScript enabled</li>
        <li>Tailwind CSS v4 with shadcn/ui initialized (<code className="font-mono text-xs text-foreground">components.json</code>)</li>
        <li>Path alias <code className="font-mono text-xs text-foreground">@/*</code> pointing to <code className="font-mono text-xs text-foreground">./src/*</code> (or matching your <code className="font-mono text-xs text-foreground">components.json</code>)</li>
      </ul>

      <DocsSectionHeading id="namespace-setup">
        Add @bharath-ui Namespace
      </DocsSectionHeading>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        Add the <code className="font-mono text-xs text-foreground">@bharath-ui</code>{" "}
        entry to your project&apos;s{" "}
        <code className="font-mono text-xs text-foreground">components.json</code>{" "}
        file so you can install any component by name:
      </p>
      <CodeSnippet
        filename="components.json"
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
      <p className="text-sm text-muted-foreground">
        Then install the components you need:
      </p>
      <PackageManagerCommand command="shadcn@latest add @bharath-ui/image-editor" />
      <PackageManagerCommand command="shadcn@latest add @bharath-ui/markdown-editor" />

      <DocsSectionHeading id="direct-url-install">
        Install Without Config
      </DocsSectionHeading>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        Prefer not to edit <code className="font-mono text-xs text-foreground">components.json</code>?
        Pass the direct registry item URL instead. Adding{" "}
        <code className="font-mono text-xs text-foreground">markdown-editor</code>{" "}
        automatically pulls <code className="font-mono text-xs text-foreground">image-editor</code>{" "}
        via <code className="font-mono text-xs text-foreground">registryDependencies</code>:
      </p>
      <PackageManagerCommand
        command={`shadcn@latest add ${REGISTRY_BASE_URL}/r/markdown-editor.json`}
      />

      <DocsSectionHeading id="toaster-provider">
        Toaster Setup
      </DocsSectionHeading>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        Both blocks emit helpful Sonner notifications for image embeds,
        validation warnings, and save actions. Make sure{" "}
        <code className="font-mono text-xs text-foreground">&lt;Toaster /&gt;</code>{" "}
        is mounted near your app root:
      </p>
      <CodeSnippet
        filename="src/main.tsx"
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
        Registry blocks resolve internal helpers using <code className="font-mono text-xs text-foreground">@/components/...</code>{" "}
        and <code className="font-mono text-xs text-foreground">@/lib/utils</code>.
        When installing into an existing customized app, inspect any diffs or pass{" "}
        <code className="font-mono text-xs text-foreground">-o</code> only if you intend to overwrite customized primitives such as <code className="font-mono text-xs text-foreground">sonner.tsx</code>.
      </p>
    </div>
  )
}
