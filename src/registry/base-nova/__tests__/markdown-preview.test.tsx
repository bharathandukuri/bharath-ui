import { fireEvent, render, screen } from "@testing-library/react"
import { Sparkles } from "lucide-react"
import { describe, expect, it, vi } from "vitest"
import {
  ALERT_TYPES,
  MarkdownPreview,
  defaultSanitizeSchema,
  hastText,
  rehypeAlerts,
  rehypeBlockLines,
  toggleTaskAtLine,
} from "@/registry/base-nova/components/markdown-preview"
import { CalloutBlock } from "@/registry/base-nova/components/markdown-preview/renderers/callout-block"
import { ImageRenderer } from "@/registry/base-nova/components/markdown-preview/renderers/image-renderer"
import { ImageAssetsContext } from "@/registry/base-nova/components/markdown-preview/renderers/contexts"

vi.mock("@/registry/base-nova/components/mermaid-renderer", () => ({
  MermaidRenderer: ({ code }: { code: string }) => (
    <div data-testid="mock-mermaid">{code}</div>
  ),
}))

describe("markdown-preview plugins & toggleTaskAtLine", () => {
  it("supports all 9 alert types case-insensitively and ignores unknown directives", () => {
    for (const type of ALERT_TYPES) {
      const tree = {
        type: "root" as const,
        children: [
          {
            type: "element" as const,
            tagName: "blockquote",
            properties: {},
            children: [
              {
                type: "element" as const,
                tagName: "p",
                properties: {},
                children: [
                  {
                    type: "text" as const,
                    value: `[!${type.toUpperCase()}] Heading\nBody`,
                  },
                ],
              },
            ],
          },
        ],
      }
      rehypeAlerts()(tree)
      expect(tree.children[0].properties).toMatchObject({
        dataAlert: type,
        dataTitle: "Heading",
      })
    }

    const unknownTree = {
      type: "root" as const,
      children: [
        {
          type: "element" as const,
          tagName: "blockquote",
          properties: {},
          children: [
            {
              type: "element" as const,
              tagName: "p",
              properties: {},
              children: [{ type: "text" as const, value: "[!UNKNOWN] Test" }],
            },
          ],
        },
      ],
    }
    rehypeAlerts()(unknownTree)
    expect(unknownTree.children[0].properties).toEqual({})
  })

  it("tags top-level elements with dataLine, extracts hastText, and toggles tasks", () => {
    const tree = {
      type: "root" as const,
      children: [
        {
          type: "element" as const,
          tagName: "p",
          properties: {},
          position: { start: { line: 4, column: 1 }, end: { line: 4, column: 5 } },
          children: [{ type: "text" as const, value: "hi" }],
        },
      ],
    }
    const emptyTextTree = {
      type: "root" as const,
      children: [
        {
          type: "element" as const,
          tagName: "blockquote",
          properties: {},
          children: [
            {
              type: "element" as const,
              tagName: "p",
              properties: {},
              children: [{ type: "text" as const, value: "[!NOTE] TitleOnly\n" }],
            },
          ],
        },
      ],
    }
    rehypeAlerts()(emptyTextTree)
    expect(emptyTextTree.children[0].children).toHaveLength(0)

    rehypeBlockLines()(tree)
    expect(tree.children[0].properties).toEqual({ dataLine: 4 })
    expect(hastText(tree.children[0])).toBe("hi")
    expect(hastText({ type: "comment" as unknown as "text", value: "x" } as never)).toBe("")
    expect(defaultSanitizeSchema.protocols?.src).toContain("asset")

    const md = "- [ ] First\n- [x] Second\n- [X] Third\nNormal line"
    expect(toggleTaskAtLine(md, 1)).toContain("- [x] First")
    expect(toggleTaskAtLine(md, 2)).toContain("- [ ] Second")
    expect(toggleTaskAtLine(md, 3)).toContain("- [ ] Third")
    expect(toggleTaskAtLine(md, 4)).toBe(md)
    expect(toggleTaskAtLine(md, 0)).toBe(md)
    expect(toggleTaskAtLine(md, 99)).toBe(md)
    // Regular list item & anchor missing id branch + embedded images prop
    const { container: second } = render(
      <MarkdownPreview
        content={"- regular item\n\n![AssetPic](asset:img1)\n\n[Missing](#missing-anchor)"}
        images={[{ fileId: "img1", url: "data:image/png;base64,AAA" }]}
      />
    )
    fireEvent.click(second.querySelector('a[href="#missing-anchor"]')!)
    expect(screen.getByAltText("AssetPic")).toHaveAttribute(
      "src",
      "data:image/png;base64,AAA"
    )
  })
})

describe("CalloutBlock & ImageRenderer", () => {
  it("renders default callout, custom callout, and plain blockquote fallback", () => {
    const { container, rerender } = render(
      <CalloutBlock type="warning" title="Careful">
        <p>Watch out</p>
      </CalloutBlock>
    )
    expect(
      container.querySelector('[data-slot="markdown-callout"]')
    ).toHaveAttribute("data-alert", "warning")
    expect(screen.getByText("Careful")).toBeInTheDocument()

    rerender(
      <CalloutBlock
        type="magic"
        callouts={{ magic: { label: "Magic", color: "#ec4899", icon: Sparkles } }}
      >
        <p>Sparkle</p>
      </CalloutBlock>
    )
    expect(screen.getByText("Magic")).toBeInTheDocument()

    rerender(
      <CalloutBlock type="not-registered">
        <p>Plain quote</p>
      </CalloutBlock>
    )
    expect(
      container.querySelector('[data-slot="markdown-callout"]')
    ).toBeNull()
    expect(screen.getByText("Plain quote")).toBeInTheDocument()
  })

  it("handles missing asset:<id>, custom resolver, |width stripping, error fallback, and zoom dialog", () => {
    const resolveAssetUrl = vi.fn((src: string) =>
      src === "custom:hero" ? "https://cdn.test/hero.png" : undefined
    )

    const { rerender } = render(
      <ImageAssetsContext.Provider
        value={{ assets: { a1: "data:image/png;base64,AAA" }, resolveAssetUrl }}
      >
        <ImageRenderer src="asset:missing" alt="Missing Photo|320" />
      </ImageAssetsContext.Provider>
    )
    expect(screen.getByText("Missing embedded image: Missing Photo")).toBeInTheDocument()

    rerender(
      <ImageAssetsContext.Provider
        value={{ assets: { a1: "data:image/png;base64,AAA" }, resolveAssetUrl }}
      >
        <ImageRenderer src="custom:hero" alt="Custom Banner|320" />
      </ImageAssetsContext.Provider>
    )
    const img = screen.getByAltText("Custom Banner") as HTMLImageElement
    expect(img.src).toBe("https://cdn.test/hero.png")
    expect(img).toHaveStyle({ width: "320px" })
    fireEvent.load(img)

    // Lightbox dialog opens
    fireEvent.click(
      screen.getByRole("button", { name: "View full-size image: Custom Banner" })
    )
    expect(
      screen.getByText("Full-size image view: Custom Banner")
    ).toBeInTheDocument()
    fireEvent.click(screen.getByRole("button", { name: "Close" }))

    // Error state fallback
    rerender(
      <ImageAssetsContext.Provider value={{ assets: {} }}>
        <ImageRenderer src="https://broken.test/404.png" alt="BrokenPic" />
      </ImageAssetsContext.Provider>
    )
    fireEvent.error(screen.getByAltText("BrokenPic"))
    expect(screen.getByText("Failed to load image: BrokenPic")).toBeInTheDocument()
    // Regular list item & anchor missing id branch + embedded images prop
    const { container: second } = render(
      <MarkdownPreview
        content={"- regular item\n\n![AssetPic](asset:img1)\n\n[Missing](#missing-anchor)"}
        images={[{ fileId: "img1", url: "data:image/png;base64,AAA" }]}
      />
    )
    fireEvent.click(second.querySelector('a[href="#missing-anchor"]')!)
    expect(screen.getByAltText("AssetPic")).toHaveAttribute(
      "src",
      "data:image/png;base64,AAA"
    )
  })
})

describe("MarkdownPreview", () => {
  it("renders emptyMessage when content is blank or whitespace", () => {
    render(<MarkdownPreview content="   " emptyMessage="Nothing here yet." />)
    expect(screen.getByText("Nothing here yet.")).toBeInTheDocument()
  })

  it("renders GFM, callouts, KaTeX math, sanitized HTML, Mermaid, CodeBlock, and interactive tasks", () => {
    const onToggleTask = vi.fn()
    const renderCodeBlock = vi.fn(({ code, language }) => (
      <div data-testid="custom-code">
        {language}:{code}
      </div>
    ))

    const content = `# Heading One

> [!TIP] Pro Tip
> Use interactive tasks.

- [ ] Task A
- [x] Task B

$x^2 + y^2$

<script>window.__xss = true</script><u>Underlined</u>

[External](https://example.com) and [Anchor](#heading-one)

\`\`\`ts
const x = 1
\`\`\`

\`\`\`mermaid
graph TD; A-->B
\`\`\`
`
    const { container } = render(
      <MarkdownPreview
        content={content}
        font="serif"
        compact
        onToggleTask={onToggleTask}
        renderCodeBlock={renderCodeBlock}
      />
    )

    expect(screen.getByText("Pro Tip")).toBeInTheDocument()
    expect(screen.getByTestId("custom-code")).toHaveTextContent("ts:const x = 1")
    expect(screen.getByTestId("mock-mermaid")).toHaveTextContent("graph TD; A-->B")

    // XSS stripped while safe raw HTML <u> stays
    expect(container.querySelector("script")).toBeNull()
    expect(container.querySelector("u")).toHaveTextContent("Underlined")

    // External link opens in new tab; anchor link stays local and scrolls cleanly
    const extLink = screen.getByRole("link", { name: "External" })
    expect(extLink).toHaveAttribute("target", "_blank")
    const anchorLink = screen.getByRole("link", { name: "Anchor" })
    expect(anchorLink).not.toHaveAttribute("target")
    fireEvent.click(anchorLink)

    // KaTeX rendered
    expect(container.querySelector(".katex")).not.toBeNull()

    // Task toggle calls onToggleTask with 1-based line
    const taskChecks = container.querySelectorAll("button.task-check")
    expect(taskChecks).toHaveLength(2)
    fireEvent.click(taskChecks[0])
    expect(onToggleTask).toHaveBeenCalledWith(6)

    // Font preset attribute
    expect(container.querySelector('[data-font="serif"]')).not.toBeNull()
  })

  it("supports disabling math, raw HTML, and Mermaid diagrams", () => {
    const { container } = render(
      <MarkdownPreview
        content={'$x^2$\n\n<b>RawBold</b>\n\n```mermaid\ngraph TD\n```'}
        enableMath={false}
        allowRawHtml={false}
        enableMermaid={false}
        typeset={false}
        renderMermaid={(c) => <div data-testid="disabled-mermaid">{c}</div>}
      />
    )

    expect(container.querySelector(".katex")).toBeNull()
    expect(container.querySelector("b")).toBeNull()
    expect(screen.queryByTestId("disabled-mermaid")).toBeNull()
    expect(container.querySelector(".typeset")).toBeNull()
    // Regular list item & anchor missing id branch + embedded images prop
    const { container: second } = render(
      <MarkdownPreview
        content={"- regular item\n\n![AssetPic](asset:img1)\n\n[Missing](#missing-anchor)"}
        images={[{ fileId: "img1", url: "data:image/png;base64,AAA" }]}
      />
    )
    fireEvent.click(second.querySelector('a[href="#missing-anchor"]')!)
    expect(screen.getByAltText("AssetPic")).toHaveAttribute(
      "src",
      "data:image/png;base64,AAA"
    )
  })
})
