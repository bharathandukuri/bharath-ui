import { act, fireEvent, render, screen, waitFor } from "@testing-library/react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { useDomDark } from "@/registry/base-nova/hooks/use-dom-dark"

const mockRender = vi.fn()
const mockInitialize = vi.fn()

vi.mock("mermaid", () => ({
  default: {
    initialize: (...args: unknown[]) => mockInitialize(...args),
    render: (...args: unknown[]) => mockRender(...args),
  },
}))

import {
  MermaidRenderer,
  downloadSvgString,
  renderMermaidDiagram,
} from "@/registry/base-nova/components/mermaid-renderer"

function DomDarkProbe({ mode }: { mode?: "auto" | "light" | "dark" }) {
  const dark = useDomDark(mode)
  return <div data-testid="dark">{String(dark)}</div>
}

describe("useDomDark", () => {
  afterEach(() => {
    document.documentElement.classList.remove("dark")
  })

  it("handles explicit light, explicit dark, and auto class observer", async () => {
    const { rerender } = render(<DomDarkProbe mode="dark" />)
    expect(screen.getByTestId("dark")).toHaveTextContent("true")

    rerender(<DomDarkProbe mode="light" />)
    expect(screen.getByTestId("dark")).toHaveTextContent("false")

    document.documentElement.classList.add("dark")
    rerender(<DomDarkProbe mode="auto" />)
    expect(screen.getByTestId("dark")).toHaveTextContent("true")

    act(() => {
      document.documentElement.classList.remove("dark")
    })
    await waitFor(() => {
      expect(screen.getByTestId("dark")).toHaveTextContent("false")
    })
  })
})

describe("mermaid-utils", () => {
  beforeEach(() => {
    mockInitialize.mockClear()
    mockRender.mockReset()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it("serializes queued renders, merges themeVariables, and survives errors", async () => {
    mockRender
      .mockResolvedValueOnce({ svg: "<svg>first</svg>" })
      .mockRejectedValueOnce(new Error("boom"))
      .mockResolvedValueOnce({ svg: "<svg>recovered</svg>" })

    const p1 = renderMermaidDiagram({
      code: "graph TD; A-->B",
      dark: true,
      securityLevel: "loose",
      themeVariables: { fontSize: "16px" },
    })
    const p2 = renderMermaidDiagram({
      code: "bad",
      dark: false,
    })
    const p3 = renderMermaidDiagram({
      code: "graph TD; C-->D",
      dark: false,
    })

    expect(await p1).toBe("<svg>first</svg>")
    await expect(p2).rejects.toThrow("boom")
    expect(await p3).toBe("<svg>recovered</svg>")
    expect(mockInitialize).toHaveBeenCalledWith(
      expect.objectContaining({
        securityLevel: "loose",
        themeVariables: expect.objectContaining({
          background: "#161a1f",
          fontSize: "16px",
        }),
      })
    )
  })

  it("downloads SVG via anchor click and revokes object URL", () => {
    vi.useFakeTimers()
    const clickSpy = vi
      .spyOn(HTMLAnchorElement.prototype, "click")
      .mockImplementation(() => {})

    downloadSvgString("<svg />", "my-chart")
    expect(URL.createObjectURL).toHaveBeenCalledTimes(1)
    expect(clickSpy).toHaveBeenCalledTimes(1)

    act(() => {
      vi.advanceTimersByTime(1000)
    })
    expect(URL.revokeObjectURL).toHaveBeenCalled()
    clickSpy.mockRestore()
  })
})

describe("MermaidRenderer", () => {
  beforeEach(() => {
    mockInitialize.mockClear()
    mockRender.mockReset()
    Object.assign(navigator, {
      clipboard: {
        writeText: vi.fn().mockResolvedValue(undefined),
      },
    })
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it("renders emptyFallback when code is blank or whitespace", () => {
    render(<MermaidRenderer code="   " emptyFallback="Empty diagram" />)
    expect(screen.getByText("Empty diagram")).toBeInTheDocument()
    expect(mockRender).not.toHaveBeenCalled()
  })

  it("renders diagram SVG, fires onRender, copies source, and opens expand + download modal", async () => {
    mockRender.mockResolvedValue({
      svg: '<svg data-testid="rendered-svg"><text>OK</text></svg>',
    })
    const onRender = vi.fn()
    const onCopy = vi.fn()

    render(
      <MermaidRenderer
        code="graph TD; A-->B"
        debounceMs={0}
        downloadName="flow"
        onRender={onRender}
        onCopy={onCopy}
        renderTools={({ code }) => (
          <button type="button" data-testid="custom-tool">
            {code.length}
          </button>
        )}
      />
    )

    await waitFor(() => {
      expect(onRender).toHaveBeenCalledWith(
        '<svg data-testid="rendered-svg"><text>OK</text></svg>'
      )
    })
    expect(screen.getByTestId("custom-tool")).toBeInTheDocument()

    // Copy action
    await act(async () => {
      fireEvent.click(
        screen.getByRole("button", { name: "Copy Mermaid source" })
      )
      await Promise.resolve()
    })
    expect(onCopy).toHaveBeenCalledWith("graph TD; A-->B")
    expect(
      screen.getByRole("button", { name: "Copied Mermaid source" })
    ).toBeInTheDocument()

    // Expand modal + download SVG
    const clickSpy = vi
      .spyOn(HTMLAnchorElement.prototype, "click")
      .mockImplementation(() => {})
    fireEvent.click(screen.getByRole("button", { name: "Expand diagram" }))
    expect(screen.getByText("Diagram")).toBeInTheDocument()
    fireEvent.click(screen.getByRole("button", { name: "SVG" }))
    expect(clickSpy).toHaveBeenCalled()
    clickSpy.mockRestore()
  })

  it("debounces updates, renders default error UI and custom renderError, and dims stale SVG", async () => {
    mockRender
      .mockResolvedValueOnce({ svg: "<svg>v1</svg>" })
      .mockRejectedValueOnce(new Error("Syntax error on line 2\nextra"))
    const onError = vi.fn()

    const { container, rerender } = render(
      <MermaidRenderer
        code="graph TD; A-->B"
        debounceMs={150}
        onError={onError}
      />
    )

    await waitFor(() => {
      expect(container.querySelector("svg")).not.toBeNull()
    })

    // Update code -> fails syntax
    rerender(
      <MermaidRenderer code="broken" debounceMs={10} onError={onError} />
    )

    await waitFor(() => {
      expect(onError).toHaveBeenCalledTimes(1)
    })
    expect(screen.getByText("Diagram syntax error")).toBeInTheDocument()
    expect(
      container.querySelector('[data-slot="mermaid-diagram"]')
    ).toHaveClass("opacity-40")

    // Custom renderError & hidden tools
    mockRender.mockRejectedValueOnce("string failure")
    rerender(
      <MermaidRenderer
        code="broken2"
        debounceMs={10}
        allowCopy={false}
        allowExpand={false}
        renderError={(msg) => <div data-testid="custom-err">{msg}</div>}
      />
    )

    await waitFor(() => {
      expect(screen.getByTestId("custom-err")).toHaveTextContent(
        "string failure"
      )
    })
    expect(
      container.querySelector('[data-slot="mermaid-tools"]')
    ).toBeNull()

    // Ignore clipboard rejection & stale async callback after unmount
    let pendingReject!: (e: Error) => void
    mockRender.mockImplementationOnce(
      () =>
        new Promise((_, rej) => {
          pendingReject = rej
        })
    )
    vi.mocked(navigator.clipboard.writeText).mockRejectedValueOnce(
      new Error("denied")
    )
    const { unmount } = render(
      <MermaidRenderer code="graph TD; Z-->W" debounceMs={0} onError={onError} />
    )
    await act(async () => {
      fireEvent.click(
        screen.getAllByRole("button", { name: "Copy Mermaid source" })[0]
      )
      await Promise.resolve()
    })
    await waitFor(() => {
      expect(mockRender).toHaveBeenCalled()
    })
    unmount()
    await act(async () => {
      pendingReject(new Error("late failure"))
      await Promise.resolve()
    })
  })
})
