export type DocRoute =
  | "/docs"
  | "/docs/installation"
  | "/docs/registry"
  | "/docs/components/image-editor"
  | "/docs/components/markdown-editor"
  | "/docs/components/codemirror-editor"

export interface NavItem {
  title: string
  href: DocRoute
  badge?: string
  description: string
  keywords?: string[]
}

export interface NavGroup {
  title: string
  items: NavItem[]
}

export interface TocItem {
  id: string
  label: string
  depth?: 2 | 3
}

export interface PropRow {
  name: string
  type: string
  defaultValue?: string
  required?: boolean
  description: string
}

export const REGISTRY_BASE_URL = "https://bharath-ui.vercel.app"
export const GITHUB_REGISTRY_URL = "https://github.com/bharathandukuri/bharath-ui"
export const GITHUB_APP_URL = "https://github.com/bharathandukuri/markdown-editor"

export const NAV_GROUPS: NavGroup[] = [
  {
    title: "Get Started",
    items: [
      {
        title: "Introduction",
        href: "/docs",
        description:
          "Reusable authoring and media blocks distributed via the shadcn registry CLI.",
        keywords: ["overview", "home", "bharath-ui", "shadcn"],
      },
      {
        title: "Installation",
        href: "/docs/installation",
        description:
          "Configure @bharath-ui in components.json and install blocks into any React project.",
        keywords: ["setup", "cli", "components.json", "tailwind"],
      },
      {
        title: "Registry JSON",
        href: "/docs/registry",
        description:
          "Inspect the registry schema, endpoints, dependencies, and CORS setup.",
        keywords: ["schema", "endpoints", "json", "cors"],
      },
    ],
  },
  {
    title: "Components",
    items: [
      {
        title: "Image Editor",
        href: "/docs/components/image-editor",
        badge: "block",
        description:
          "Interactive crop, preset & custom aspect ratio (W:H), rotate, flip, paste, and drop editor.",
        keywords: ["crop", "aspect ratio", "custom ratio", "rotate", "dialog", "canvas"],
      },
      {
        title: "Markdown Editor",
        href: "/docs/components/markdown-editor",
        badge: "block",
        description:
          "CodeMirror 6 Markdown editor with toolbar presets, editor-scoped shortcuts, lists, and image tracking.",
        keywords: ["codemirror", "toolbar", "shortcuts", "image upload", "latex", "gfm"],
      },
      {
        title: "CodeMirror Editor",
        href: "/docs/components/codemirror-editor",
        description:
          "Lightweight CodeMirror 6 wrapper with line numbers, auto dark mode, and imperative ref API.",
        keywords: ["codemirror", "ref", "theme", "line numbers", "keybindings"],
      },
    ],
  },
]

export const FLAT_NAV_ITEMS = NAV_GROUPS.flatMap((g) => g.items)

export const TOC_BY_ROUTE: Record<DocRoute, TocItem[]> = {
  "/docs": [
    { id: "overview", label: "Overview" },
    { id: "available-blocks", label: "Available Blocks" },
    { id: "quick-start", label: "Quick Start" },
    { id: "design-principles", label: "Design Principles" },
  ],
  "/docs/installation": [
    { id: "prerequisites", label: "Prerequisites" },
    { id: "namespace-setup", label: "Add @bharath-ui Namespace" },
    { id: "direct-url-install", label: "Install Without Config" },
    { id: "toaster-provider", label: "Toaster Setup" },
    { id: "path-aliases", label: "Path Aliases" },
  ],
  "/docs/registry": [
    { id: "endpoints", label: "Registry Endpoints" },
    { id: "schema", label: "Registry Manifest" },
    { id: "self-hosting", label: "CORS & Hosting" },
  ],
  "/docs/components/image-editor": [
    { id: "preview", label: "Preview" },
    { id: "installation", label: "Installation" },
    { id: "usage", label: "Usage" },
    { id: "examples", label: "Examples" },
    { id: "custom-ratio", label: "Custom Aspect Ratio", depth: 3 },
    { id: "dialog-mode", label: "Dialog Mode", depth: 3 },
    { id: "api-reference", label: "API Reference" },
    { id: "image-editor-props", label: "ImageEditorProps", depth: 3 },
    { id: "image-editor-dialog-props", label: "ImageEditorDialogProps", depth: 3 },
    { id: "image-editor-result", label: "ImageEditorResult", depth: 3 },
  ],
  "/docs/components/markdown-editor": [
    { id: "preview", label: "Preview" },
    { id: "installation", label: "Installation" },
    { id: "usage", label: "Usage" },
    { id: "toolbar-presets", label: "Toolbar Presets" },
    { id: "image-handling", label: "Image Handling" },
    { id: "keyboard-shortcuts", label: "Keyboard Shortcuts" },
    { id: "api-reference", label: "API Reference" },
    { id: "markdown-editor-props", label: "MarkdownEditorProps", depth: 3 },
    { id: "value-types", label: "Value & Stats Types", depth: 3 },
  ],
  "/docs/components/codemirror-editor": [
    { id: "preview", label: "Preview" },
    { id: "installation", label: "Installation" },
    { id: "usage", label: "Usage" },
    { id: "theme-sync", label: "Automatic Theme Sync" },
    { id: "api-reference", label: "API Reference" },
    { id: "codemirror-props", label: "CodeMirrorEditorProps", depth: 3 },
    { id: "codemirror-ref", label: "CodeMirrorEditorRef", depth: 3 },
  ],
}

export const KEYBOARD_SHORTCUTS: {
  action: string
  keys: string
  scope: string
}[] = [
  { action: "Undo", keys: "Mod+Z", scope: "Editor" },
  { action: "Redo", keys: "Mod+Y", scope: "Editor" },
  { action: "Heading 1 / 2 / 3", keys: "Mod+Alt+1 / 2 / 3", scope: "Editor" },
  { action: "Bold", keys: "Mod+B", scope: "Editor" },
  { action: "Italic", keys: "Mod+I", scope: "Editor" },
  { action: "Underline", keys: "Mod+U", scope: "Editor" },
  { action: "Strikethrough", keys: "Mod+Shift+X", scope: "Editor" },
  { action: "Subscript / Superscript", keys: "Mod+Alt+, / .", scope: "Editor" },
  { action: "Inline Code", keys: "Mod+Alt+C", scope: "Editor" },
  { action: "Fenced Code Block", keys: "Mod+Alt+Shift+C", scope: "Editor" },
  { action: "Inline Math (LaTeX)", keys: "Mod+Alt+M", scope: "Editor" },
  { action: "Block Math (LaTeX)", keys: "Mod+Alt+Shift+M", scope: "Editor" },
  { action: "Bullet / Numbered List", keys: "Mod+Alt+U / O", scope: "Editor" },
  { action: "Quote / Table / Divider", keys: "Mod+Alt+Q / T / D", scope: "Editor" },
  { action: "Insert Link", keys: "Mod+K", scope: "Editor" },
  { action: "Insert / Edit Image", keys: "Mod+Alt+I", scope: "Editor" },
  { action: "Save (when onSave set)", keys: "Mod+S", scope: "Editor" },
  { action: "List continuation & indent", keys: "Enter / Tab / Shift+Tab", scope: "Editor" },
]

export const IMAGE_EDITOR_PROPS: PropRow[] = [
  {
    name: "onApply",
    type: "(result: ImageEditorResult) => void | Promise<void>",
    required: true,
    description: "Callback invoked with the cropped/transformed File, data URL, dimensions, and alt text.",
  },
  {
    name: "initialFile",
    type: "File | null",
    defaultValue: "null",
    description: "Preloaded image File object opened directly into the crop stage.",
  },
  {
    name: "initialSrc",
    type: "string | null",
    defaultValue: "null",
    description: "Preloaded image URL (data URI or CORS-enabled URL).",
  },
  {
    name: "initialAlt",
    type: "string",
    defaultValue: '""',
    description: "Initial alt-text string populated in the footer input.",
  },
  {
    name: "aspectPresets",
    type: 'AspectPreset[]',
    defaultValue: '["free", "1:1", "4:3", "16:9", "custom"]',
    description: "Aspect ratio buttons rendered in the toolbar.",
  },
  {
    name: "defaultAspect",
    type: '"free" | "1:1" | "4:3" | "16:9" | "custom"',
    defaultValue: '"free"',
    description: "Initial active aspect ratio mode.",
  },
  {
    name: "defaultCustomRatio",
    type: "{ width: number; height: number }",
    defaultValue: "{ width: 3, height: 2 }",
    description: 'Initial W:H ratio when "custom" aspect mode is active.',
  },
  {
    name: "maxFileSizeBytes",
    type: "number",
    defaultValue: "10 * 1024 * 1024",
    description: "Maximum accepted file size in bytes (defaults to 10 MB).",
  },
  {
    name: "allowAltText",
    type: "boolean",
    defaultValue: "true",
    description: "Shows or hides the image alt-text input field.",
  },
  {
    name: "allowTransform",
    type: "boolean",
    defaultValue: "true",
    description: "Shows or hides rotate 90° and horizontal/vertical flip controls.",
  },
  {
    name: "allowPaste",
    type: "boolean",
    defaultValue: "true",
    description: "Enables pasting an image directly from the system clipboard.",
  },
  {
    name: "showHeader",
    type: "boolean",
    defaultValue: "false",
    description: "Renders an internal title bar when used standalone outside a dialog.",
  },
  {
    name: "submitLabel",
    type: "string",
    defaultValue: '"Apply & Insert"',
    description: "Label for the primary confirm button.",
  },
  {
    name: "cancelLabel",
    type: "string",
    defaultValue: '"Cancel"',
    description: "Label for the optional cancel button.",
  },
  {
    name: "onCancel",
    type: "() => void",
    description: "When provided, renders a Cancel button and triggers this handler.",
  },
  {
    name: "isSubmitting",
    type: "boolean",
    defaultValue: "false",
    description: "External busy state that disables actions and displays a loading spinner.",
  },
  {
    name: "onError",
    type: "(error: Error) => void",
    description: "Custom error handler (falls back to Sonner toast error).",
  },
  {
    name: "onImageChange",
    type: "(dims: { width: number; height: number } | null) => void",
    description: "Notifies parent when an image is loaded or cleared (helpful for sizing).",
  },
  {
    name: "className / stageClassName",
    type: "string",
    description: "Tailwind classes applied to the root container and canvas viewport.",
  },
]

export const IMAGE_EDITOR_DIALOG_PROPS: PropRow[] = [
  {
    name: "open / isOpen",
    type: "boolean",
    defaultValue: "false",
    description: "Controlled open state (supports both shadcn `open` and `isOpen`).",
  },
  {
    name: "onOpenChange / onClose",
    type: "(open: boolean) => void",
    description: "Open-state callback triggered when the dialog opens or closes.",
  },
  {
    name: "title",
    type: "string",
    defaultValue: '"Crop & Edit Image"',
    description: "Dialog header title shown once an image is loaded.",
  },
  {
    name: "emptyTitle",
    type: "string",
    defaultValue: '"Upload Image"',
    description: "Dialog header title shown in the initial dropzone state.",
  },
]

export const IMAGE_EDITOR_RESULT_FIELDS: PropRow[] = [
  { name: "file", type: "File", description: "Processed PNG File ready for upload or local storage." },
  { name: "dataUrl", type: "string", description: "Base64 data URI representation of the final image." },
  { name: "width", type: "number", description: "Final cropped/transformed pixel width." },
  { name: "height", type: "number", description: "Final cropped/transformed pixel height." },
  { name: "alt", type: "string", description: "User-entered alt text (or filename fallback)." },
  { name: "wasModified", type: "boolean", description: "True if crop, rotation, or flip altered the source image." },
]

export const MARKDOWN_EDITOR_PROPS: PropRow[] = [
  {
    name: "value",
    type: "MarkdownEditorValue | string",
    description: "Controlled content and tracked uploadedImages array (or plain Markdown string).",
  },
  {
    name: "defaultValue",
    type: "MarkdownEditorValue | string",
    description: "Initial value when used as an uncontrolled component.",
  },
  {
    name: "onChange",
    type: "(value: MarkdownEditorValue) => void",
    description: "Called whenever Markdown content or uploadedImages changes.",
  },
  {
    name: "onContentChange",
    type: "(content: string) => void",
    description: "Simplified change callback receiving only the raw Markdown string.",
  },
  {
    name: "toolbar",
    type: 'boolean | "all" | "simple" | "minimal" | ToolbarItem[]',
    defaultValue: '"all"',
    description: "Configures toolbar preset, custom array of groups/actions, or false to hide.",
  },
  {
    name: "extraToolbarActions",
    type: "React.ReactNode",
    description: "Custom trailing actions rendered on the right edge of the toolbar.",
  },
  {
    name: "onImageUpload",
    type: "(file: File) => Promise<UploadedImage>",
    description: "Custom upload handler (defaults to embedding an offline base64 data URI).",
  },
  {
    name: "imageEditorProps",
    type: 'Partial<Omit<ImageEditorProps, "onApply" | "onCancel">>',
    description: "Forwards aspectPresets, defaultAspect, maxFileSizeBytes, etc. to ImageEditorDialog.",
  },
  {
    name: "onSave",
    type: "(value: MarkdownEditorValue) => void | Promise<void>",
    description: "Binds Mod+S inside CodeMirror to save the current MarkdownEditorValue.",
  },
  {
    name: "showLineNumbers",
    type: "boolean",
    defaultValue: "true",
    description: "Toggles the CodeMirror line-number gutter.",
  },
  {
    name: "showFooter",
    type: "boolean",
    defaultValue: "true",
    description: "Shows the bottom stats bar (lines, words, chars, active images).",
  },
  {
    name: "renderFooter",
    type: "(stats: MarkdownEditorStats) => React.ReactNode",
    description: "Custom footer renderer receiving live document statistics.",
  },
  {
    name: "allowImageDrop / allowImagePaste",
    type: "boolean",
    defaultValue: "true",
    description: "Enables drag-and-drop and clipboard image pasting into the editor.",
  },
  {
    name: "editorOptions",
    type: "CodeMirrorEditorOptions",
    description: "Configures fontSize, lineHeight, wordWrap, and lineNumbers on CodeMirror.",
  },
  {
    name: "height / minHeight",
    type: "string | number",
    defaultValue: '"100%" / 360',
    description: "Explicit CSS height or pixel dimensions for the editor container.",
  },
  {
    name: "modelPath",
    type: "string",
    description: "Key to reset or track document identity across tabs/notes cleanly.",
  },
  {
    name: "readOnly / isLoading",
    type: "boolean",
    defaultValue: "false",
    description: "Disables editing or overlays a loading spinner.",
  },
  {
    name: "onEditorReady",
    type: "(view: EditorView) => void",
    description: "Exposes the mounted CodeMirror 6 EditorView instance.",
  },
]

export const CODEMIRROR_PROPS: PropRow[] = [
  {
    name: "value / defaultValue",
    type: "string",
    description: "Controlled or initial document string.",
  },
  {
    name: "onChange",
    type: "(value: string) => void",
    description: "Fired on document edits initiated by the user.",
  },
  {
    name: "theme",
    type: '"light" | "dark" | "auto"',
    defaultValue: '"auto"',
    description: 'Synchronizes with <html class="dark"> automatically via MutationObserver when "auto".',
  },
  {
    name: "options",
    type: "CodeMirrorEditorOptions",
    description: "{ fontSize?: number; lineHeight?: number; wordWrap?: boolean; lineNumbers?: boolean }",
  },
  {
    name: "keybindings",
    type: "KeyBinding[]",
    description: "Editor-scoped CodeMirror keybindings active only while focused.",
  },
  {
    name: "bordered",
    type: "boolean",
    defaultValue: "false",
    description: "Adds subtle border and rounded container styling when rendered standalone.",
  },
  {
    name: "height / placeholder / readOnly",
    type: "string | number / string / boolean",
    description: "Layout height, empty state text, and read-only toggle.",
  },
  {
    name: "onReady / onBlur",
    type: "(view: EditorView) => void / () => void",
    description: "Lifecycle callbacks for mounting and blur events.",
  },
]

export const CODEMIRROR_REF_METHODS: PropRow[] = [
  { name: "getView()", type: "() => EditorView | null", description: "Returns underlying CodeMirror EditorView." },
  { name: "getValue() / setValue(v)", type: "() => string / (v: string) => void", description: "Reads or replaces document contents imperatively." },
  { name: "focus() / hasFocus()", type: "() => void / () => boolean", description: "Focuses the editor or checks focus state." },
  { name: "getSelectedText()", type: "() => string", description: "Returns the currently selected text range." },
  { name: "insertText(text)", type: "(text: string) => void", description: "Replaces the active selection cleanly." },
  { name: "wrapSelection(before, after, fallback?)", type: "(...) => void", description: "Wraps or unwraps selected text with Markdown delimiters." },
  { name: "replaceCurrentLine(fn)", type: "((line: string) => string) => void", description: "Transforms the active line in place (used for headings)." },
  { name: "undo() / redo()", type: "() => void", description: "Triggers CodeMirror history commands." },
]
