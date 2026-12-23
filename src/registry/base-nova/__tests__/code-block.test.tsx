import { act, fireEvent, render, screen, waitFor } from "@testing-library/react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockFooter,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
  HighlightedCodeBlock,
} from "@/registry/base-nova/components/code-block"
import {
  highlightCode,
  loadHighlighter,
} from "@/registry/base-nova/lib/highlighter"

describe("highlighter", () => {
  it("resolves all supported language grammars and aliases and highlights code into tokens", async () => {
    const langs = [
      "bash",
      "c",
      "cpp",
      "c++",
      "csharp",
      "cs",
      "css",
      "diff",
      "dockerfile",
      "docker",
      "go",
      "graphql",
      "gql",
      "html",
      "java",
      "javascript",
      "js",
      "json",
      "jsonc",
      "jsx",
      "kotlin",
      "kt",
      "markdown",
      "md",
      "php",
      "python",
      "py",
      "ruby",
      "rb",
      "rust",
      "rs",
      "scss",
      "sql",
      "swift",
      "toml",
      "tsx",
      "typescript",
      "ts",
      "xml",
      "svg",
      "yaml",
      "yml",
      "sh",
      "shell",
      "shellscript",
      "zsh",
    ]
    for (const lang of langs) {
      const hl = await loadHighlighter(lang)
      expect(hl).not.toBeNull()
    }

    const hl = await loadHighlighter("ts")
    expect(hl).not.toBeNull()
    const res = hl!.highlight("const x: number = 1\nconst y = 2")
    expect(res.lines).toHaveLength(2)
    expect(res.state).toBeDefined()

    const ansi = await loadHighlighter("ansi")
    expect(ansi).not.toBeNull()
    const ansiRes = ansi!.highlight("hello\nworld")
    expect(ansiRes.lines).toHaveLength(2)

    const unknown = await loadHighlighter("nonexistent-lang-xyz")
    expect(unknown).toBeNull()

    const lines = await highlightCode("export default 42", "js")
    expect(lines).not.toBeNull()
    expect(lines!.length).toBe(1)

    const empty = await highlightCode("plain text", "nonexistent-lang-xyz")
    expect(empty).toBeNull()
  })
})

describe("CodeBlock primitives & HighlightedCodeBlock", () => {
  beforeEach(() => {
    Object.assign(navigator, {
      clipboard: {
        writeText: vi.fn().mockResolvedValue(undefined),
      },
    })
  })

  afterEach(() => {
    vi.useRealTimers()
    vi.restoreAllMocks()
  })

  it("renders composable CodeBlock parts, variants, line numbers, and footer", () => {
    const { container } = render(
      <CodeBlock variant="destructive" size="sm">
        <CodeBlockHeader>
          <CodeBlockTitle>config.ts</CodeBlockTitle>
          <CodeBlockActions>
            <CodeBlockCopyButton value="const a = 1" />
          </CodeBlockActions>
        </CodeBlockHeader>
        <CodeBlockContent lineNumbers startLine={5} wrap>
          {"const a = 1\n\nconst b = 2\n"}
        </CodeBlockContent>
        <CodeBlockFooter>2 lines</CodeBlockFooter>
      </CodeBlock>
    )

    expect(screen.getByText("config.ts")).toBeInTheDocument()
    expect(screen.getByText("2 lines")).toBeInTheDocument()

    const root = container.querySelector('[data-slot="code-block"]')
    expect(root).toHaveAttribute("data-variant", "destructive")
    expect(root).toHaveAttribute("data-size", "sm")

    const pre = container.querySelector('[data-slot="code-block-content"]')
    expect(pre).toHaveAttribute("data-wrap", "true")
    expect(pre).toHaveAttribute("data-numbered", "true")
    expect(pre).toHaveStyle({ counterReset: "line 4" })

    const lines = container.querySelectorAll('[data-slot="code-block-line"]')
    expect(lines).toHaveLength(3)
    expect(lines[1].textContent).toBe("\n")
  })

  it("renders CodeBlockLine diff variants and empty children", () => {
    const { container } = render(
      <CodeBlockContent>
        <CodeBlockLine variant="added">+ added</CodeBlockLine>
        <CodeBlockLine variant="removed">- removed</CodeBlockLine>
        <CodeBlockLine variant="highlighted">highlighted</CodeBlockLine>
        <CodeBlockLine>{[]}</CodeBlockLine>
      </CodeBlockContent>
    )
    const lines = container.querySelectorAll('[data-slot="code-block-line"]')
    expect(lines[0]).toHaveAttribute("data-variant", "added")
    expect(lines[1]).toHaveAttribute("data-variant", "removed")
    expect(lines[2]).toHaveAttribute("data-variant", "highlighted")
    expect(lines[3].textContent).toBe("\n")
  })

  it("handles copy button success, auto-reset, and clipboard rejection", async () => {
    vi.useFakeTimers()
    const onCopy = vi.fn()
    const onClick = vi.fn()

    render(
      <CodeBlockCopyButton
        value="npm test"
        copiedDuration={500}
        onCopy={onCopy}
        onClick={onClick}
      />
    )

    const btn = screen.getByRole("button", { name: "Copy" })
    await act(async () => {
      fireEvent.click(btn)
      await Promise.resolve()
    })

    expect(onClick).toHaveBeenCalledTimes(1)
    expect(onCopy).toHaveBeenCalledWith("npm test")
    expect(btn).toHaveAttribute("data-copied", "true")
    expect(screen.getByRole("button", { name: "Copied" })).toBeInTheDocument()

    act(() => {
      vi.advanceTimersByTime(500)
    })
    expect(btn).not.toHaveAttribute("data-copied")

    // Rejection path must not throw or mark copied
    vi.mocked(navigator.clipboard.writeText).mockRejectedValueOnce(
      new Error("denied")
    )
    await act(async () => {
      fireEvent.click(btn)
      await Promise.resolve()
    })
    expect(btn).not.toHaveAttribute("data-copied")
  })

  it("highlights code async and supports diff/highlight line precedence & headless mode", async () => {
    const code = "line1\nline2\nline3\nline4\n"
    const { container, rerender } = render(
      <HighlightedCodeBlock
        code={code}
        language="ts"
        filename="demo.ts"
        startLine={10}
        addedLines={[10]}
        removedLines={[11]}
        highlightLines={[12]}
        footer={<span>footer slot</span>}
      />
    )

    expect(screen.getByText("demo.ts")).toBeInTheDocument()
    expect(screen.getByText("footer slot")).toBeInTheDocument()

    await waitFor(() => {
      const spans = container.querySelectorAll(
        '[data-slot="code-block-line-content"] span'
      )
      expect(spans.length).toBeGreaterThan(0)
    })

    const lines = container.querySelectorAll('[data-slot="code-block-line"]')
    expect(lines[0]).toHaveAttribute("data-variant", "added")
    expect(lines[1]).toHaveAttribute("data-variant", "removed")
    expect(lines[2]).toHaveAttribute("data-variant", "highlighted")
    expect(lines[3]).toHaveAttribute("data-variant", "default")

    // Headless (no language & no filename) with showCopy=false
    rerender(
      <HighlightedCodeBlock
        code="plain"
        language=""
        showCopy={false}
        lineNumbers={false}
      />
    )
    expect(
      container.querySelector('[data-slot="code-block-header"]')
    ).toBeNull()
    expect(
      container.querySelector('[data-slot="code-block-copy-button"]')
    ).toBeNull()
  })
})
