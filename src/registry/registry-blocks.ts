import type { Registry } from "shadcn/schema"

const BASE_URL = "https://bharath-ui.vercel.app"

export const blocks: Registry["items"] = [
  {
    name: "code-block",
    type: "registry:block",
    title: "Code Block",
    description:
      "Composable Shiki syntax-highlighted code block with light/dark dual themes, line numbers, diff/highlight line variants, and copy button.",
    dependencies: ["class-variance-authority", "lucide-react", "shiki"],
    registryDependencies: ["button"],
    files: [
      {
        path: "lib/highlighter.tsx",
        type: "registry:lib",
        target: "lib/highlighter.tsx",
      },
      {
        path: "hooks/use-highlighted-code.ts",
        type: "registry:hook",
        target: "hooks/use-highlighted-code.ts",
      },
      {
        path: "components/code-block/code-block.tsx",
        type: "registry:component",
        target: "components/code-block/code-block.tsx",
      },
      {
        path: "components/code-block/index.ts",
        type: "registry:component",
        target: "components/code-block/index.ts",
      },
    ],
  },
  {
    name: "mermaid-renderer",
    type: "registry:block",
    title: "Mermaid Renderer",
    description:
      "Theme-aware Mermaid SVG diagram renderer with debounced render queue, error fallback, copy source, expand modal, and SVG export.",
    dependencies: ["lucide-react", "mermaid"],
    registryDependencies: ["button", "dialog", "spinner"],
    files: [
      {
        path: "styles/registry.css",
        type: "registry:file",
        target: "styles/bharath-ui.css",
      },
      {
        path: "hooks/use-dom-dark.ts",
        type: "registry:hook",
        target: "hooks/use-dom-dark.ts",
      },
      {
        path: "components/mermaid-renderer/types.ts",
        type: "registry:component",
        target: "components/mermaid-renderer/types.ts",
      },
      {
        path: "components/mermaid-renderer/mermaid-utils.ts",
        type: "registry:component",
        target: "components/mermaid-renderer/mermaid-utils.ts",
      },
      {
        path: "components/mermaid-renderer/mermaid-renderer.tsx",
        type: "registry:component",
        target: "components/mermaid-renderer/mermaid-renderer.tsx",
      },
      {
        path: "components/mermaid-renderer/index.ts",
        type: "registry:component",
        target: "components/mermaid-renderer/index.ts",
      },
    ],
  },
  {
    name: "image-editor",
    type: "registry:block",
    title: "Image Editor",
    description:
      "Reusable canvas image cropper with preset & custom W:H aspect ratios, rotate, flip, paste, drop, and standalone or dialog modes.",
    dependencies: ["lucide-react"],
    registryDependencies: [
      "badge",
      "button",
      "dialog",
      "input",
      "label",
      "spinner",
      "tooltip",
    ],
    files: [
      {
        path: "styles/registry.css",
        type: "registry:file",
        target: "styles/bharath-ui.css",
      },
      {
        path: "components/image-editor/types.ts",
        type: "registry:component",
        target: "components/image-editor/types.ts",
      },
      {
        path: "components/image-editor/canvas-utils.ts",
        type: "registry:component",
        target: "components/image-editor/canvas-utils.ts",
      },
      {
        path: "components/image-editor/image-crop-canvas.tsx",
        type: "registry:component",
        target: "components/image-editor/image-crop-canvas.tsx",
      },
      {
        path: "components/image-editor/image-editor.tsx",
        type: "registry:component",
        target: "components/image-editor/image-editor.tsx",
      },
      {
        path: "components/image-editor/image-editor-dialog.tsx",
        type: "registry:component",
        target: "components/image-editor/image-editor-dialog.tsx",
      },
      {
        path: "components/image-editor/index.ts",
        type: "registry:component",
        target: "components/image-editor/index.ts",
      },
    ],
  },
  {
    name: "markdown-preview",
    type: "registry:block",
    title: "Markdown Preview",
    description:
      "Typeset Markdown renderer with Shiki code blocks, KaTeX math, callouts, Mermaid diagrams, interactive checklists, and image lightbox.",
    dependencies: [
      "katex",
      "lucide-react",
      "react-markdown",
      "rehype-katex",
      "rehype-raw",
      "rehype-sanitize",
      "rehype-slug",
      "remark-gfm",
      "remark-math",
    ],
    registryDependencies: [
      "button",
      "dialog",
      `${BASE_URL}/r/code-block.json`,
      `${BASE_URL}/r/mermaid-renderer.json`,
    ],
    files: [
      {
        path: "styles/typeset.css",
        type: "registry:file",
        target: "styles/typeset.css",
      },
      {
        path: "styles/registry.css",
        type: "registry:file",
        target: "styles/bharath-ui.css",
      },
      {
        path: "components/markdown-preview/types.ts",
        type: "registry:component",
        target: "components/markdown-preview/types.ts",
      },
      {
        path: "components/markdown-preview/plugins.ts",
        type: "registry:component",
        target: "components/markdown-preview/plugins.ts",
      },
      {
        path: "components/markdown-preview/renderers/contexts.ts",
        type: "registry:component",
        target: "components/markdown-preview/renderers/contexts.ts",
      },
      {
        path: "components/markdown-preview/renderers/callout-block.tsx",
        type: "registry:component",
        target: "components/markdown-preview/renderers/callout-block.tsx",
      },
      {
        path: "components/markdown-preview/renderers/image-renderer.tsx",
        type: "registry:component",
        target: "components/markdown-preview/renderers/image-renderer.tsx",
      },
      {
        path: "components/markdown-preview/markdown-preview.tsx",
        type: "registry:component",
        target: "components/markdown-preview/markdown-preview.tsx",
      },
      {
        path: "components/markdown-preview/index.ts",
        type: "registry:component",
        target: "components/markdown-preview/index.ts",
      },
    ],
  },
  {
    name: "markdown-toolbar",
    type: "registry:block",
    title: "Markdown Toolbar",
    description:
      "Editor-agnostic Markdown formatting toolbar, dialogs, status bar, and built-in textarea adapter so users can bring any editor.",
    dependencies: ["lucide-react"],
    registryDependencies: [
      "badge",
      "button",
      "dialog",
      "input",
      "kbd",
      "label",
      "scroll-area",
      "separator",
      "spinner",
      "tooltip",
    ],
    files: [
      {
        path: "components/markdown-toolbar/types.ts",
        type: "registry:component",
        target: "components/markdown-toolbar/types.ts",
      },
      {
        path: "components/markdown-toolbar/toolbar-config.ts",
        type: "registry:component",
        target: "components/markdown-toolbar/toolbar-config.ts",
      },
      {
        path: "components/markdown-toolbar/toolbar-action.tsx",
        type: "registry:component",
        target: "components/markdown-toolbar/toolbar-action.tsx",
      },
      {
        path: "components/markdown-toolbar/markdown-toolbar.tsx",
        type: "registry:component",
        target: "components/markdown-toolbar/markdown-toolbar.tsx",
      },
      {
        path: "components/markdown-toolbar/markdown-status-bar.tsx",
        type: "registry:component",
        target: "components/markdown-toolbar/markdown-status-bar.tsx",
      },
      {
        path: "components/markdown-toolbar/dialogs/link-dialog.tsx",
        type: "registry:component",
        target: "components/markdown-toolbar/dialogs/link-dialog.tsx",
      },
      {
        path: "components/markdown-toolbar/dialogs/session-images-dialog.tsx",
        type: "registry:component",
        target: "components/markdown-toolbar/dialogs/session-images-dialog.tsx",
      },
      {
        path: "components/markdown-toolbar/adapters/types.ts",
        type: "registry:component",
        target: "components/markdown-toolbar/adapters/types.ts",
      },
      {
        path: "components/markdown-toolbar/adapters/markdown-ops.ts",
        type: "registry:component",
        target: "components/markdown-toolbar/adapters/markdown-ops.ts",
      },
      {
        path: "components/markdown-toolbar/adapters/use-textarea-adapter.ts",
        type: "registry:component",
        target:
          "components/markdown-toolbar/adapters/use-textarea-adapter.ts",
      },
      {
        path: "components/markdown-toolbar/adapters/codemirror-adapter.ts",
        type: "registry:component",
        target: "components/markdown-toolbar/adapters/codemirror-adapter.ts",
      },
      {
        path: "components/markdown-toolbar/adapters/monaco-adapter.ts",
        type: "registry:component",
        target: "components/markdown-toolbar/adapters/monaco-adapter.ts",
      },
      {
        path: "components/markdown-toolbar/utils/image-tracker.ts",
        type: "registry:component",
        target: "components/markdown-toolbar/utils/image-tracker.ts",
      },
      {
        path: "components/markdown-toolbar/index.ts",
        type: "registry:component",
        target: "components/markdown-toolbar/index.ts",
      },
    ],
  },
]
