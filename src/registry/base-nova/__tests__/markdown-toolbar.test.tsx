import * as React from "react"
import { act, fireEvent, render, screen, waitFor } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"
import {
  LinkDialog,
  MarkdownStatusBar,
  MarkdownToolbar,
  SessionImagesDialog,
  TOOLBAR_ACTIONS,
  assetUrl,
  computeInsertText,
  computeListEnter,
  computeListTab,
  computeReplaceCurrentLine,
  computeWrapSelection,
  createCodeMirrorMarkdownAdapter,
  createCodeMirrorMarkdownKeymap,
  createMonacoMarkdownAdapter,
  executeToolbarAction,
  extractFileIdsFromMarkdown,
  fileToUploadedImage,
  formatShortcut,
  newAssetId,
  openImageInNewTab,
  readFileAsDataUrl,
  syncImageReferences,
  useCodeMirrorMarkdownAdapter,
  useMonacoMarkdownAdapter,
  useTextareaMarkdownAdapter,
  type CodeMirrorViewLike,
  type MarkdownEditorAdapter,
  type MonacoEditorLike,
  type UploadedImage,
} from "@/registry/base-nova/components/markdown-toolbar"

describe("markdown-ops & image-tracker", () => {
  it("computes inserts, wrap/unwrap, and current line replacement", () => {
    expect(computeInsertText("hello world", 5, 6, ", ")).toEqual({
      value: "hello, world",
      selectionStart: 7,
      selectionEnd: 7,
    })

    // Wrap default fallback & wrap selected
    expect(computeWrapSelection("", 0, 0, "**", "**", "bold")).toEqual({
      value: "**bold**",
      selectionStart: 2,
      selectionEnd: 6,
    })
    expect(computeWrapSelection("say hi now", 4, 6, "*", "*", "em")).toEqual({
      value: "say *hi* now",
      selectionStart: 5,
      selectionEnd: 7,
    })
    // Unwrap markers outside selection
    expect(computeWrapSelection("say **hi** now", 6, 8, "**", "**")).toEqual({
      value: "say hi now",
      selectionStart: 4,
      selectionEnd: 6,
    })
    // Unwrap markers inside selection
    expect(computeWrapSelection("**hi**", 0, 6, "**", "**")).toEqual({
      value: "hi",
      selectionStart: 0,
      selectionEnd: 2,
    })

    expect(
      computeReplaceCurrentLine("first\nsecond\nthird", 8, (l) => l.toUpperCase())
    ).toEqual({
      value: "first\nSECOND\nthird",
      selectionStart: 12,
      selectionEnd: 12,
    })
  })

  it("handles list continuation, exit, quote continuation, and tab/shift-tab indentation", () => {
    expect(computeListEnter("- item", 3, 6)).toBeNull()
    expect(computeListEnter("- item", 6, 6)?.value).toBe("- item\n- ")
    expect(computeListEnter("* [x] done", 10, 10)?.value).toBe(
      "* [x] done\n* [ ] "
    )
    expect(computeListEnter("2. second", 9, 9)?.value).toBe("2. second\n3. ")
    expect(computeListEnter("> quoted", 8, 8)?.value).toBe("> quoted\n> ")
    expect(computeListEnter("- ", 2, 2)?.value).toBe("")
    expect(computeListEnter("  - ", 4, 4)?.value).toBe("")
    expect(computeListEnter("> ", 2, 2)?.value).toBe("")

    expect(computeListTab("- item", 6, false)).toEqual({
      value: "  - item",
      selectionStart: 8,
      selectionEnd: 8,
    })
    expect(computeListTab("  - item", 8, true)).toEqual({
      value: "- item",
      selectionStart: 6,
      selectionEnd: 6,
    })
    expect(computeListTab("plain", 5, false)).toBeNull()
    expect(computeListTab("- item", 6, true)).toBeNull()
  })

  it("executes toolbar actions on any MarkdownEditorAdapter", () => {
    let text = "Hello"
    const undo = vi.fn()
    const redo = vi.fn()
    const adapter: MarkdownEditorAdapter = {
      getValue: () => text,
      getSelectedText: () => "Hello",
      insertText: (t) => {
        text += t
      },
      wrapSelection: (b, a, d) => {
        text = `${b}${text || d}${a}`
      },
      replaceCurrentLine: (fn) => {
        text = fn(text)
      },
      undo,
      redo,
    }

    executeToolbarAction(adapter, TOOLBAR_ACTIONS.find((a) => a.id === "undo")!)
    executeToolbarAction(adapter, TOOLBAR_ACTIONS.find((a) => a.id === "redo")!)
    expect(undo).toHaveBeenCalledTimes(1)
    expect(redo).toHaveBeenCalledTimes(1)

    const h1 = TOOLBAR_ACTIONS.find((a) => a.id === "h1")!
    executeToolbarAction(adapter, h1)
    expect(text).toBe("# Hello")
    executeToolbarAction(adapter, h1)
    expect(text).toBe("Hello")

    executeToolbarAction(adapter, TOOLBAR_ACTIONS.find((a) => a.id === "hr")!)
    expect(text).toContain("\n---\n")

    executeToolbarAction(adapter, TOOLBAR_ACTIONS.find((a) => a.id === "table")!)
    expect(text).toContain("| Column 1")
  })

  it("tracks asset IDs, validates image uploads, reads DataUrls, and opens images", async () => {
    expect(assetUrl("img-1234")).toBe("asset:img-1234")
    expect(newAssetId()).toMatch(/^img-[a-f0-9]{10}$/)

    const ids = extractFileIdsFromMarkdown(
      "![a](asset:img-aaaa) ![b](asset:img-aaaa) ![c](asset:img-bbbb)"
    )
    expect(ids).toEqual(["img-aaaa", "img-bbbb"])

    const imgs: UploadedImage[] = [
      {
        fileId: "img-aaaa",
        url: "data:image/png;base64,a",
        originalFileName: "a.png",
        size: 100,
        contentType: "image/png",
        uploadedAt: "2026-01-01T00:00:00Z",
      },
      {
        fileId: "img-unused",
        url: "data:image/png;base64,b",
        originalFileName: "u.png",
        size: 200,
        contentType: "image/png",
        uploadedAt: "2026-01-01T00:00:00Z",
      },
    ]
    const sync = syncImageReferences("![a](asset:img-aaaa)", imgs)
    expect(sync.referencedCount).toBe(1)
    expect(sync.unusedCount).toBe(1)

    await expect(
      fileToUploadedImage(new File(["x"], "bad.txt", { type: "text/plain" }))
    ).rejects.toThrow("Only image files are supported.")

    const big = new File([new Uint8Array(10 * 1024 * 1024 + 5)], "big.png", {
      type: "image/png",
    })
    await expect(fileToUploadedImage(big)).rejects.toThrow(
      "Image size must be less than 10MB."
    )

    const valid = new File(["png"], "ok.png", { type: "image/png" })
    const uploaded = await fileToUploadedImage(valid)
    expect(uploaded.originalFileName).toBe("ok.png")
    const dataUrl = await readFileAsDataUrl(new Blob(["abc"], { type: "text/plain" }))
    expect(dataUrl.startsWith("data:")).toBe(true)

    const openSpy = vi.spyOn(window, "open").mockImplementation(() => null)
    await openImageInNewTab("https://example.com/a.png")
    expect(openSpy).toHaveBeenCalledWith(
      "https://example.com/a.png",
      "_blank",
      "noopener,noreferrer"
    )
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        blob: async () => new Blob(["png"], { type: "image/png" }),
      })
    )
    await openImageInNewTab("data:image/png;base64,AAAA")
    expect(openSpy).toHaveBeenCalledTimes(2)
    openSpy.mockRestore()
    vi.unstubAllGlobals()

    class BadReader {
      error = new Error("blob read fail")
      onerror: (() => void) | null = null
      readAsDataURL() {
        queueMicrotask(() => this.onerror?.())
      }
    }
    vi.stubGlobal("FileReader", BadReader)
    await expect(readFileAsDataUrl(new Blob(["x"]))).rejects.toThrow(
      "blob read fail"
    )
    vi.unstubAllGlobals()
  })
})

describe("CodeMirror & Monaco adapters", () => {
  it("drives CodeMirrorViewLike state edits and keymap bindings", () => {
    let doc = "hello world"
    let sel = { from: 6, to: 11, head: 11 }
    const undo = vi.fn()
    const redo = vi.fn()
    const focus = vi.fn()

    const view: CodeMirrorViewLike = {
      state: {
        doc: {
          toString: () => doc,
          sliceString: (f, t) => doc.slice(f, t),
          lineAt: () => ({ from: 0, to: doc.length, text: doc }),
        },
        selection: { main: sel },
      },
      dispatch: (tr) => {
        if (tr.changes) {
          doc =
            doc.slice(0, tr.changes.from) +
            tr.changes.insert +
            doc.slice(tr.changes.to)
          view.state.selection.main = {
            from: tr.selection?.anchor ?? 0,
            to: tr.selection?.head ?? tr.selection?.anchor ?? 0,
            head: tr.selection?.head ?? tr.selection?.anchor ?? 0,
          }
          sel = view.state.selection.main
        }
      },
      focus,
    }

    const adapter = createCodeMirrorMarkdownAdapter(view, { undo, redo })
    expect(adapter.getValue()).toBe("hello world")
    expect(adapter.getSelectedText()).toBe("world")
    adapter.wrapSelection("**", "**")
    expect(doc).toBe("hello **world**")
    adapter.replaceCurrentLine((l) => `## ${l}`)
    expect(doc).toBe("## hello **world**")
    adapter.insertText("!")
    expect(doc).toBe("## hello **world**!")
    adapter.undo?.()
    adapter.redo?.()
    expect(undo).toHaveBeenCalledWith(view)
    expect(redo).toHaveBeenCalledWith(view)

    const onOpenLink = vi.fn()
    const onOpenImage = vi.fn()
    const bindings = createCodeMirrorMarkdownKeymap(adapter, {
      onOpenLink,
      onOpenImage,
    })
    bindings.find((b) => b.key === "Mod-K")?.run(view)
    bindings.find((b) => b.key === "Mod-Alt-I")?.run(view)
    expect(onOpenLink).toHaveBeenCalled()
    expect(onOpenImage).toHaveBeenCalled()

    // Null view safety
    const empty = createCodeMirrorMarkdownAdapter(null)
    expect(empty.getValue()).toBe("")
    expect(empty.getSelectedText()).toBe("")
    empty.insertText("x")
  })

  it("drives MonacoEditorLike edits, offset mapping, undo/redo, and null safety", () => {
    let lines = ["hello world"]
    let selection = {
      startLineNumber: 1,
      startColumn: 7,
      endLineNumber: 1,
      endColumn: 12,
    }
    const trigger = vi.fn()
    const focus = vi.fn()
    const pushUndoStop = vi.fn(() => true)

    const model = {
      getValue: () => lines.join("\n"),
      getValueInRange: (r: typeof selection) =>
        lines[0].slice(r.startColumn - 1, r.endColumn - 1),
      getOffsetAt: (pos: { lineNumber: number; column: number }) =>
        pos.column - 1,
      getPositionAt: (offset: number) => ({
        lineNumber: 1,
        column: offset + 1,
      }),
    }

    const editor: MonacoEditorLike = {
      getModel: () => model,
      getSelection: () => selection,
      executeEdits: (_src, edits) => {
        for (const e of edits) {
          const line = lines[0]
          const before = line.slice(0, e.range.startColumn - 1)
          const after = line.slice(e.range.endColumn - 1)
          lines = [`${before}${e.text ?? ""}${after}`]
        }
        return true
      },
      setSelection: (s) => {
        selection = s
      },
      pushUndoStop,
      trigger,
      focus,
    }

    const adapter = createMonacoMarkdownAdapter(editor)
    expect(adapter.getValue()).toBe("hello world")
    expect(adapter.getSelectedText()).toBe("world")
    adapter.wrapSelection("**", "**")
    expect(lines[0]).toBe("hello **world**")
    adapter.replaceCurrentLine((l) => `# ${l}`)
    expect(lines[0]).toBe("# hello **world**")
    adapter.insertText("!")
    expect(lines[0]).toBe("# hello **world**!")
    adapter.undo?.()
    adapter.redo?.()
    expect(trigger).toHaveBeenCalledWith("markdown-toolbar", "undo", null)
    expect(trigger).toHaveBeenCalledWith("markdown-toolbar", "redo", null)

    const empty = createMonacoMarkdownAdapter(null)
    expect(empty.getValue()).toBe("")
    expect(empty.getSelectedText()).toBe("")
    empty.insertText("x")
  })

  it("exposes memoized adapters via useCodeMirrorMarkdownAdapter and useMonacoMarkdownAdapter", () => {
    function HookProbe() {
      const view: CodeMirrorViewLike = {
        state: {
          doc: {
            toString: () => "line",
            sliceString: () => "line",
            lineAt: () => ({ from: 0, to: 4, text: "line" }),
          },
          selection: { main: { from: 0, to: 4, head: 4 } },
        },
        dispatch: vi.fn(),
        focus: vi.fn(),
      }
      const editor: MonacoEditorLike = {
        getModel: () => ({
          getValue: () => "line",
          getValueInRange: () => "line",
          getOffsetAt: () => 0,
          getPositionAt: () => ({ lineNumber: 1, column: 1 }),
        }),
        getSelection: () => ({
          startLineNumber: 1,
          startColumn: 1,
          endLineNumber: 1,
          endColumn: 5,
        }),
        executeEdits: vi.fn(() => true),
        setSelection: vi.fn(),
        pushUndoStop: vi.fn(() => true),
        trigger: vi.fn(),
        focus: vi.fn(),
      }
      const cmRef = React.useRef<CodeMirrorViewLike | null>(view)
      const monacoRef = React.useRef<MonacoEditorLike | null>(editor)
      const cm = useCodeMirrorMarkdownAdapter(cmRef, {
        undo: vi.fn(),
        redo: vi.fn(),
      })
      const monaco = useMonacoMarkdownAdapter(monacoRef)
      return (
        <div>
          <div data-testid="probe">
            {cm.getSelectedText()}|{monaco.getSelectedText()}
          </div>
          <button
            type="button"
            onClick={() => {
              cm.insertText("a")
              cm.wrapSelection("*", "*")
              cm.replaceCurrentLine((l) => l)
              cm.undo?.()
              cm.redo?.()
              cm.focus?.()
              monaco.insertText("a")
              monaco.wrapSelection("*", "*")
              monaco.replaceCurrentLine((l) => l)
              monaco.undo?.()
              monaco.redo?.()
              monaco.focus?.()
            }}
          >
            DriveHooks
          </button>
        </div>
      )
    }
    render(<HookProbe />)
    expect(screen.getByTestId("probe")).toHaveTextContent("line|line")
    fireEvent.click(screen.getByRole("button", { name: "DriveHooks" }))
  })
})

function TextareaHarness({
  onOpenLink,
  onOpenImage,
  onSave,
}: {
  onOpenLink?: () => void
  onOpenImage?: () => void
  onSave?: (v: string) => void
}) {
  const ref = React.useRef<HTMLTextAreaElement>(null)
  const [val, setVal] = React.useState("- first item")
  const { adapter, stats, onChange, textareaProps } =
    useTextareaMarkdownAdapter({
      ref,
      value: val,
      onChange: setVal,
      onOpenLink,
      onOpenImage,
      onSave,
    })

  return (
    <div>
      <MarkdownToolbar
        adapter={adapter}
        onOpenLinkDialog={onOpenLink}
        onOpenImageDialog={onOpenImage}
      />
      <textarea
        ref={ref}
        aria-label="md-input"
        value={val}
        onChange={(e) => onChange(e.target.value)}
        {...textareaProps}
      />
      <MarkdownStatusBar stats={stats} />
    </div>
  )
}

describe("useTextareaMarkdownAdapter, MarkdownToolbar, StatusBar & Dialogs", () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it("handles keyboard shortcuts, undo/redo, list continuation, and stats", async () => {
    const onOpenLink = vi.fn()
    const onOpenImage = vi.fn()
    const onSave = vi.fn()

    render(
      <TextareaHarness
        onOpenLink={onOpenLink}
        onOpenImage={onOpenImage}
        onSave={onSave}
      />
    )

    const textarea = screen.getByLabelText("md-input") as HTMLTextAreaElement
    expect(screen.getByText("1 lines")).toBeInTheDocument()

    // Cmd/Ctrl+K, Cmd+Alt+I, Cmd+S
    fireEvent.keyDown(textarea, { key: "k", ctrlKey: true })
    fireEvent.keyDown(textarea, { key: "i", ctrlKey: true, altKey: true })
    fireEvent.keyDown(textarea, { key: "s", ctrlKey: true })
    expect(onOpenLink).toHaveBeenCalledTimes(1)
    expect(onOpenImage).toHaveBeenCalledTimes(1)
    expect(onSave).toHaveBeenCalledWith("- first item")

    // Enter continues bullet list & Tab indents
    textarea.setSelectionRange(12, 12)
    fireEvent.keyDown(textarea, { key: "Enter" })
    expect(textarea.value).toBe("- first item\n- ")

    fireEvent.keyDown(textarea, { key: "Tab" })
    expect(textarea.value).toBe("- first item\n  - ")

    // Bold wraps text
    textarea.setSelectionRange(2, 7)
    fireEvent.keyDown(textarea, { key: "b", ctrlKey: true })
    expect(textarea.value).toContain("**first**")

    // Direct adapter API calls (getValue, getSelectedText, insertText, wrapSelection, replaceCurrentLine)
    fireEvent.click(screen.getByRole("button", { name: "Bold" }))
    fireEvent.click(screen.getByRole("button", { name: "Italic" }))
    fireEvent.click(screen.getByRole("button", { name: "Heading 2" }))

    // Undo and Redo via Mod+Z and Mod+Shift+Z
    fireEvent.keyDown(textarea, { key: "z", ctrlKey: true })
    fireEvent.keyDown(textarea, { key: "z", ctrlKey: true, shiftKey: true })
    expect(textarea.value).toContain("## ")
  })

  it("supports toolbar presets, custom items, toolbar=false, onExecuteAction, and extraActions", () => {
    const onExecuteAction = vi.fn()
    const { container, rerender } = render(
      <MarkdownToolbar
        toolbar={["bold", "italic"]}
        onExecuteAction={onExecuteAction}
        extraActions={<button type="button">CustomTrailing</button>}
      />
    )

    expect(screen.getByRole("button", { name: "Bold" })).toBeInTheDocument()
    expect(screen.queryByRole("button", { name: "Heading 1" })).toBeNull()
    expect(screen.getByText("CustomTrailing")).toBeInTheDocument()

    fireEvent.click(screen.getByRole("button", { name: "Bold" }))
    expect(onExecuteAction).toHaveBeenCalledWith(
      expect.objectContaining({ id: "bold" })
    )

    rerender(<MarkdownToolbar toolbar={false} />)
    expect(container.firstChild).toBeNull()

    // Toolbar clicks through adapter directly without onExecuteAction intercept
    const insertText = vi.fn()
    const directAdapter: MarkdownEditorAdapter = {
      getValue: () => "hi",
      getSelectedText: () => "",
      insertText,
      wrapSelection: vi.fn(),
      replaceCurrentLine: vi.fn(),
    }
    render(<MarkdownToolbar toolbar={["hr"]} adapter={directAdapter} />)
    fireEvent.click(
      screen.getByRole("button", { name: /Divider|Horizontal Rule/i })
    )
    expect(insertText).toHaveBeenCalledWith("\n---\n")

    // Empty toolbar sections with only extraActions still renders
    render(
      <MarkdownToolbar
        toolbar={[]}
        showSessionImages={false}
        extraActions={<span>ExtraOnly</span>}
      />
    )
    expect(screen.getByText("ExtraOnly")).toBeInTheDocument()

    // Status bar with images & unused / all in use badges
    const onOpenImages = vi.fn()
    const baseStats = {
      lines: 2,
      words: 4,
      chars: 20,
      referencedCount: 1,
      unusedCount: 2,
      totalImages: 3,
    }
    const { rerender: rerenderBar } = render(
      <MarkdownStatusBar stats={baseStats} onOpenSessionImages={onOpenImages} />
    )
    expect(screen.getByText("2 unused")).toBeInTheDocument()
    fireEvent.click(screen.getByText("3 images").closest("button")!)
    expect(onOpenImages).toHaveBeenCalledTimes(1)
    rerenderBar(
      <MarkdownStatusBar
        stats={{ ...baseStats, unusedCount: 0, referencedCount: 3 }}
      />
    )
    expect(screen.getByText("all in use")).toBeInTheDocument()

    expect(formatShortcut("Mod+B")).toMatch(/Ctrl\+B|⌘B/)
  })

  it("renders LinkDialog validation, escaping, and submit/reset", () => {
    const onSubmit = vi.fn()
    const onOpenChange = vi.fn()

    render(
      <LinkDialog
        open
        onOpenChange={onOpenChange}
        onSubmit={onSubmit}
        initialText="Docs [v1]"
      />
    )

    // Empty URL triggers validation
    fireEvent.click(screen.getByRole("button", { name: "Insert Link" }))
    expect(screen.getByRole("alert")).toHaveTextContent(
      "Please enter a valid URL."
    )

    fireEvent.change(screen.getByLabelText(/URL/), {
      target: { value: "https://example.com" },
    })
    fireEvent.change(screen.getByLabelText(/Tooltip/), {
      target: { value: 'My "Quote"' },
    })
    fireEvent.click(screen.getByRole("button", { name: "Insert Link" }))

    expect(onSubmit).toHaveBeenCalledWith(
      '[Docs \\[v1\\]](https://example.com "My \\"Quote\\"")'
    )
    expect(onOpenChange).toHaveBeenCalledWith(false)
  })

  it("renders SessionImagesDialog empty, active vs unused states, purge, insert, and delete error", async () => {
    const onInsert = vi.fn()
    const onDelete = vi.fn()
    const onError = vi.fn()

    const imgs: UploadedImage[] = [
      {
        fileId: "img-inuse",
        url: "https://cdn.test/1.png",
        originalFileName: "used.png",
        size: 2048,
        contentType: "image/png",
        uploadedAt: "2026-01-01T00:00:00Z",
      },
      {
        fileId: "img-stale",
        url: "https://cdn.test/2.png",
        originalFileName: "stale.png",
        size: 4096,
        contentType: "image/png",
        uploadedAt: "2026-01-01T00:00:00Z",
      },
    ]

    const { rerender } = render(
      <SessionImagesDialog
        open
        content=""
        images={[]}
        onInsertImage={onInsert}
        onDeleteImage={onDelete}
      />
    )
    expect(
      screen.getByText("No images tracked in this session yet.")
    ).toBeInTheDocument()

    rerender(
      <SessionImagesDialog
        open
        content="![used](asset:img-inuse)"
        images={imgs}
        onInsertImage={onInsert}
        onDeleteImage={onDelete}
        onError={onError}
      />
    )

    expect(screen.getByText("In Use")).toBeInTheDocument()
    expect(screen.getByText("Unused")).toBeInTheDocument()

    // Insert button inserts sanitized alt markdown
    const insertButtons = screen.getAllByRole("button", { name: /Insert/i })
    fireEvent.click(insertButtons[0])
    expect(onInsert).toHaveBeenCalledWith("![used](asset:img-inuse)")

    // Purge unused removes only unreferenced image
    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: /Purge Unused \(1\)/ }))
    })
    expect(onDelete).toHaveBeenCalledWith("img-stale")

    // Error callback on failing delete
    onDelete.mockImplementationOnce(() => {
      throw new Error("delete failed")
    })
    const deleteBtns = screen.getAllByRole("button", { name: /Delete/i })
    fireEvent.click(deleteBtns[0])
    await waitFor(() => {
      expect(onError).toHaveBeenCalledWith(expect.any(Error))
    })

    // Custom async onPurgeUnused error path + Cancel closes dialog
    const onPurgeUnused = vi.fn().mockRejectedValueOnce(new Error("purge fail"))
    rerender(
      <SessionImagesDialog
        open
        content=""
        images={imgs}
        onInsertImage={onInsert}
        onDeleteImage={onDelete}
        onPurgeUnused={onPurgeUnused}
        onError={onError}
      />
    )
    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: /Purge Unused/ }))
    })
    expect(onError).toHaveBeenCalledWith(expect.objectContaining({ message: "purge fail" }))
    const closeButtons = screen.getAllByRole("button", { name: "Close" })
    fireEvent.click(closeButtons[closeButtons.length - 1])
  })
})
