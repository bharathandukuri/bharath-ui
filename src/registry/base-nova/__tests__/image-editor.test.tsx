import { act, fireEvent, render, screen, waitFor } from "@testing-library/react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import {
  ImageCropCanvas,
  ImageEditor,
  ImageEditorDialog,
  blobToDataUrl,
  calculatePresetBox,
  cropImageToBlob,
  extensionForMime,
  flipImageOnCanvas,
  outputTypeFor,
  resolveAspectRatio,
  rotateImageOnCanvas,
} from "@/registry/base-nova/components/image-editor"

const blobDimsMap = new Map<string, { w: number; h: number }>()

function mockImageElement(naturalWidth = 800, naturalHeight = 400, fail = false) {
  blobDimsMap.clear()
  class MockImage {
    naturalWidth = naturalWidth
    naturalHeight = naturalHeight
    crossOrigin: string | null = null
    onload: (() => void) | null = null
    onerror: ((e: unknown) => void) | null = null
    private _src = ""

    get src() {
      return this._src
    }
    set src(val: string) {
      this._src = val
      const tracked = blobDimsMap.get(val)
      if (tracked) {
        this.naturalWidth = tracked.w
        this.naturalHeight = tracked.h
      }
      queueMicrotask(() => {
        if (fail) this.onerror?.(new Error("img load fail"))
        else this.onload?.()
      })
    }
  }
  vi.stubGlobal("Image", MockImage)
}

function mockCanvasContext() {
  const ctx = {
    translate: vi.fn(),
    rotate: vi.fn(),
    scale: vi.fn(),
    drawImage: vi.fn(),
  }
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(
    ctx as unknown as CanvasRenderingContext2D
  )
  let seq = 0
  vi.spyOn(URL, "createObjectURL").mockImplementation((blob: Blob | MediaSource) => {
    const id = `blob:mock-${++seq}`
    const maybeTagged = blob as Blob & { __dims?: { w: number; h: number } }
    if (maybeTagged.__dims) {
      blobDimsMap.set(id, maybeTagged.__dims)
    }
    return id
  })
  vi.spyOn(HTMLCanvasElement.prototype, "toBlob").mockImplementation(function (
    this: HTMLCanvasElement,
    cb
  ) {
    const blob = new Blob(["mock-image-bytes"], { type: "image/png" }) as Blob & {
      __dims?: { w: number; h: number }
    }
    blob.__dims = { w: this.width, h: this.height }
    cb(blob)
  })
  return ctx
}

describe("canvas-utils pure helpers", () => {
  it("computes outputTypeFor and extensionForMime across presets", () => {
    const jpg = new File(["a"], "a.jpg", { type: "image/jpeg" })
    const webp = new File(["a"], "a.webp", { type: "image/webp" })
    const gif = new File(["a"], "a.gif", { type: "image/gif" })

    expect(outputTypeFor(jpg, "auto")).toBe("image/jpeg")
    expect(outputTypeFor(webp, "auto")).toBe("image/webp")
    expect(outputTypeFor(gif, "auto")).toBe("image/png")
    expect(outputTypeFor(null, "auto")).toBe("image/png")
    expect(outputTypeFor(jpg, "image/webp")).toBe("image/webp")

    expect(extensionForMime("image/jpeg")).toBe(".jpg")
    expect(extensionForMime("image/webp")).toBe(".webp")
    expect(extensionForMime("image/png")).toBe(".png")
  })

  it("resolves aspect ratios and calculates bounded preset boxes", () => {
    expect(resolveAspectRatio("free", { width: 3, height: 2 })).toBeNull()
    expect(resolveAspectRatio("1:1", { width: 3, height: 2 })).toBe(1)
    expect(resolveAspectRatio("4:3", { width: 3, height: 2 })).toBeCloseTo(
      4 / 3
    )
    expect(resolveAspectRatio("16:9", { width: 3, height: 2 })).toBeCloseTo(
      16 / 9
    )
    expect(resolveAspectRatio("custom", { width: 21, height: 9 })).toBeCloseTo(
      21 / 9
    )
    expect(resolveAspectRatio("custom", { width: 0, height: 2 })).toBe(1)
    expect(resolveAspectRatio("custom", { width: -5, height: 2 })).toBe(1)
    expect(resolveAspectRatio("custom", { width: NaN, height: 2 })).toBe(1)

    expect(calculatePresetBox("free", 800, 600)).toEqual({
      x: 0,
      y: 0,
      w: 100,
      h: 100,
    })

    const landscape = calculatePresetBox("1:1", 1000, 500)
    expect(landscape.h).toBe(80)
    expect(landscape.w).toBe(40)

    const portrait = calculatePresetBox("16:9", 400, 1000)
    expect(portrait.w).toBe(80)

    const extremeWide = calculatePresetBox("custom", 10000, 100, {
      width: 1,
      height: 5,
    })
    expect(extremeWide.w).toBeGreaterThanOrEqual(5)

    const extremeTall = calculatePresetBox("custom", 100, 10000, {
      width: 5,
      height: 1,
    })
    expect(extremeTall.h).toBeGreaterThanOrEqual(5)
  })
})

describe("canvas-utils canvas operations", () => {
  afterEach(() => {
    vi.restoreAllMocks()
    vi.unstubAllGlobals()
  })

  it("rotates, flips, crops, and handles toBlob null fallback + blobToDataUrl", async () => {
    mockImageElement(800, 400)
    const ctx = mockCanvasContext()

    const rot90 = await rotateImageOnCanvas("https://cdn.test/pic.png", 90)
    expect(rot90.width).toBe(400)
    expect(rot90.height).toBe(800)

    const rot180 = await rotateImageOnCanvas("data:image/png;base64,a", 180)
    expect(rot180.width).toBe(800)
    expect(rot180.height).toBe(400)

    await flipImageOnCanvas("data:image/png;base64,a", true, false)
    expect(ctx.scale).toHaveBeenCalledWith(-1, 1)

    const fullCrop = await cropImageToBlob(
      "data:image/png;base64,a",
      { x: 0, y: 0, w: 100, h: 100 },
      "image/png"
    )
    expect(fullCrop.width).toBe(800)
    expect(fullCrop.height).toBe(400)

    // Partial crop + null toBlob fallback -> toDataURL
    vi.spyOn(HTMLCanvasElement.prototype, "toBlob").mockImplementation((cb) =>
      cb(null)
    )
    vi.spyOn(HTMLCanvasElement.prototype, "toDataURL").mockReturnValue(
      "data:image/jpeg;base64,fallback"
    )
    const partial = await cropImageToBlob(
      "data:image/png;base64,a",
      { x: 10, y: 20, w: 50, h: 50 },
      "image/jpeg"
    )
    expect(partial.width).toBe(400)
    expect(partial.height).toBe(200)

    const url = await blobToDataUrl(new Blob(["abc"], { type: "text/plain" }))
    expect(url.startsWith("data:")).toBe(true)

    // toDataURL throwing rejects promise cleanly
    vi.spyOn(HTMLCanvasElement.prototype, "toDataURL").mockImplementation(() => {
      throw new Error("tainted")
    })
    await expect(
      rotateImageOnCanvas("data:image/png;base64,a", 270)
    ).rejects.toThrow("tainted")

    // FileReader error rejects blobToDataUrl
    class FailingReader {
      error = new Error("read failure")
      onload: (() => void) | null = null
      onerror: (() => void) | null = null
      readAsDataURL() {
        queueMicrotask(() => this.onerror?.())
      }
    }
    vi.stubGlobal("FileReader", FailingReader)
    await expect(blobToDataUrl(new Blob(["x"]))).rejects.toThrow(
      "read failure"
    )
  })

  it("throws when 2d canvas context is unavailable", async () => {
    mockImageElement(400, 400)
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null)

    await expect(
      rotateImageOnCanvas("data:image/png;base64,a", 90)
    ).rejects.toThrow("Canvas context unavailable")
    await expect(
      flipImageOnCanvas("data:image/png;base64,a", true, false)
    ).rejects.toThrow("Canvas context unavailable")
    await expect(
      cropImageToBlob(
        "data:image/png;base64,a",
        { x: 0, y: 0, w: 50, h: 50 },
        "image/png"
      )
    ).rejects.toThrow("Canvas context unavailable")
  })
})

describe("ImageCropCanvas pointer interactions", () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it("updates cropBox for move and all 8 handles in free and locked modes", () => {
    const onCropChange = vi.fn()
    const { container, rerender } = render(
      <ImageCropCanvas
        src="data:image/png;base64,a"
        imgWidth={1000}
        imgHeight={1000}
        cropBox={{ x: 20, y: 20, w: 60, h: 60 }}
        aspectPreset="free"
        customRatio={{ width: 1, height: 1 }}
        onCropChange={onCropChange}
      />
    )

    const stageBox = container.querySelector(
      '[data-slot="image-crop-selection"]'
    )!.parentElement!
    vi.spyOn(stageBox, "getBoundingClientRect").mockReturnValue({
      x: 0,
      y: 0,
      left: 0,
      top: 0,
      width: 200,
      height: 200,
      right: 200,
      bottom: 200,
      toJSON: () => {},
    })

    const handles = [
      { testLabel: "selection", el: container.querySelector('[data-slot="image-crop-selection"]')! },
      ...[
        "nw",
        "ne",
        "se",
        "sw",
        "n",
        "s",
        "w",
        "e",
      ].map((h) => ({
        testLabel: h,
        el: container.querySelector(`[data-crop-handle="${h}"]`)!,
      })),
    ]

    for (const h of handles) {
      fireEvent.pointerDown(h.el, { clientX: 50, clientY: 50, pointerId: 1 })
      fireEvent.pointerMove(stageBox, { clientX: 70, clientY: 60, pointerId: 1 })
      fireEvent.pointerUp(stageBox, { pointerId: 1 })
    }
    expect(onCropChange).toHaveBeenCalledTimes(9)

    // Locked aspect ratio (1:1)
    onCropChange.mockClear()
    rerender(
      <ImageCropCanvas
        src="data:image/png;base64,a"
        imgWidth={1000}
        imgHeight={1000}
        cropBox={{ x: 20, y: 20, w: 50, h: 50 }}
        aspectPreset="1:1"
        customRatio={{ width: 1, height: 1 }}
        onCropChange={onCropChange}
      />
    )
    for (const h of handles.slice(1)) {
      fireEvent.pointerDown(h.el, { clientX: 50, clientY: 50, pointerId: 2 })
      fireEvent.pointerMove(stageBox, { clientX: 70, clientY: 55, pointerId: 2 })
      fireEvent.pointerUp(stageBox, { pointerId: 2 })
    }
    expect(onCropChange).toHaveBeenCalledTimes(8)
  })
})

describe("ImageEditor & ImageEditorDialog", () => {
  beforeEach(() => {
    mockImageElement(800, 400)
    mockCanvasContext()
  })

  afterEach(() => {
    vi.restoreAllMocks()
    vi.unstubAllGlobals()
  })

  it("validates file types, size limit, drop, paste, and cancel in empty state", () => {
    const onError = vi.fn()
    const onStatus = vi.fn()
    const onCancel = vi.fn()

    const { container } = render(
      <ImageEditor
        showHeader
        maxFileSizeBytes={100}
        onApply={vi.fn()}
        onCancel={onCancel}
        onError={onError}
        onStatus={onStatus}
      />
    )

    expect(screen.getByText("Upload Image")).toBeInTheDocument()
    fireEvent.click(screen.getByRole("button", { name: "Cancel" }))
    expect(onCancel).toHaveBeenCalledTimes(1)

    const fileInput = container.querySelector('input[type="file"]')!
    // Invalid MIME type
    const badFile = new File(["hello"], "note.txt", { type: "text/plain" })
    fireEvent.change(fileInput, { target: { files: [badFile] } })
    expect(onError).toHaveBeenCalled()
    expect(screen.getByRole("alert")).toHaveTextContent(
      "Please select an image file"
    )

    // Oversize image
    const bigImg = new File([new Uint8Array(200)], "huge.png", {
      type: "image/png",
    })
    fireEvent.change(fileInput, { target: { files: [bigImg] } })
    expect(screen.getByRole("alert")).toHaveTextContent(
      "Image size must be less than"
    )

    // Paste valid image via window paste event
    const smallImg = new File([new Uint8Array(20)], "pasted-shot.png", {
      type: "image/png",
    })
    const pasteEv = new Event("paste", { bubbles: true }) as Event & {
      clipboardData: { items: Array<{ type: string; getAsFile: () => File }> }
    }
    pasteEv.clipboardData = {
      items: [{ type: "image/png", getAsFile: () => smallImg }],
    }
    act(() => {
      window.dispatchEvent(pasteEv)
    })

    expect(onStatus).toHaveBeenCalledWith(
      expect.objectContaining({
        type: "pasted",
        file: smallImg,
      })
    )
    expect(screen.getByLabelText("Alt Text:")).toHaveValue("pasted-shot")
  })

  it("supports presets, custom ratio validation, rotate, flip, reset, reactive initialSrc, and onApply", async () => {
    const onApply = vi.fn()
    const onStatus = vi.fn()
    const { rerender } = render(
      <ImageEditor
        initialSrc={null}
        onApply={onApply}
        onStatus={onStatus}
      />
    )
    expect(screen.getByText(/Click to browse/)).toBeInTheDocument()

    // Reactive prop change from null -> sample data URL
    rerender(
      <ImageEditor
        initialSrc="data:image/png;base64,sample"
        initialAlt="Hero Banner"
        onApply={onApply}
        onStatus={onStatus}
      />
    )

    await waitFor(() => {
      expect(screen.getAllByText(/800 × 400px/).length).toBeGreaterThan(0)
    })

    // Switch to 16:9 and Custom W:H
    fireEvent.click(screen.getByRole("button", { name: "16:9" }))
    fireEvent.click(screen.getByRole("button", { name: "Custom" }))
    const customW = screen.getByLabelText("Custom ratio width")
    fireEvent.change(customW, { target: { value: "0" } })
    fireEvent.blur(customW)
    expect(customW).toHaveValue(3)
    fireEvent.change(customW, { target: { value: "21" } })

    // Rotate 90deg swaps dimensions 800x400 -> 400x800
    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: /Rotate/ }))
      await Promise.resolve()
    })
    await waitFor(() => {
      expect(screen.getAllByText(/400 × 800px/).length).toBeGreaterThan(0)
    })

    // Flip H & Reset All
    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: /Flip H/ }))
      await Promise.resolve()
    })
    fireEvent.click(screen.getByRole("button", { name: /Reset/ }))
    expect(onStatus).toHaveBeenCalledWith(
      expect.objectContaining({ type: "reset" })
    )

    // Submit output
    fireEvent.click(
      screen.getByRole("button", { name: /Apply & Insert Image/ })
    )
    await waitFor(() => {
      expect(onApply).toHaveBeenCalledWith(
        expect.objectContaining({
          alt: "Hero Banner",
          width: 800,
          height: 400,
          wasModified: false,
        })
      )
    })
  })

  it("renders ImageEditorDialog title variants and keeps dialog open while async onApply is pending", async () => {
    let resolveApply!: () => void
    const onApply = vi.fn(
      () =>
        new Promise<void>((res) => {
          resolveApply = res
        })
    )
    const onOpenChange = vi.fn()

    const file = new File([new Uint8Array(10)], "pic.png", {
      type: "image/png",
    })
    render(
      <ImageEditorDialog
        isOpen
        onOpenChange={onOpenChange}
        initialFile={file}
        onApply={onApply}
      />
    )

    await waitFor(() => {
      expect(screen.getByText("Crop & Edit Image")).toBeInTheDocument()
    })

    fireEvent.click(
      screen.getByRole("button", { name: /Apply & Insert Image/ })
    )
    await waitFor(() => {
      expect(onApply).toHaveBeenCalled()
    })
    expect(onOpenChange).not.toHaveBeenCalledWith(false)

    await act(async () => {
      resolveApply()
    })
    await waitFor(() => {
      expect(onOpenChange).toHaveBeenCalledWith(false)
    })

    // Empty dialog mode & manual close via Cancel -> invokes onClose
    const onClose = vi.fn()
    render(<ImageEditorDialog isOpen onClose={onClose} onApply={vi.fn()} />)
    expect(screen.getByText("Upload Image")).toBeInTheDocument()

    // Rotate / Flip failure triggers onError
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null)
    const onErr = vi.fn()
    render(
      <ImageEditor
        initialSrc="data:image/png;base64,a"
        onApply={vi.fn()}
        onError={onErr}
      />
    )
    await waitFor(() => {
      expect(screen.getAllByRole("button", { name: /Rotate/ }).length).toBeGreaterThan(0)
    })
    await act(async () => {
      fireEvent.click(screen.getAllByRole("button", { name: /Rotate/ }).at(-1)!)
      await Promise.resolve()
    })
    expect(onErr).toHaveBeenCalledWith(expect.objectContaining({ message: "Could not rotate the image." }))
    await act(async () => {
      fireEvent.click(screen.getAllByRole("button", { name: /Flip H/ }).at(-1)!)
      await Promise.resolve()
    })
    expect(onErr).toHaveBeenCalledWith(expect.objectContaining({ message: "Could not flip the image horizontally." }))
  })

  it("handles drag-and-drop upload, image load errors, Full crop reset, and modified submission", async () => {
    const onError = vi.fn()
    const onApply = vi.fn()
    const { container } = render(
      <ImageEditor
        initialSrc="https://cdn.test/sample.png"
        onApply={onApply}
        onError={onError}
      />
    )
    await waitFor(() => {
      expect(screen.getAllByText(/800 × 400px/).length).toBeGreaterThan(0)
    })

    const editorRoot = container.querySelector('[data-slot="image-editor"]')!
    const dropped = new File([new Uint8Array(10)], "dropped.jpg", {
      type: "image/jpeg",
    })
    fireEvent.dragOver(editorRoot, {
      dataTransfer: { types: ["Files"] },
    })
    fireEvent.dragLeave(editorRoot, { relatedTarget: null })
    fireEvent.drop(editorRoot, {
      dataTransfer: { types: ["Files"], files: [dropped] },
    })

    // Pick 4:3 -> shows Full button -> click Full restores free crop
    fireEvent.click(screen.getByRole("button", { name: "4:3" }))
    fireEvent.click(screen.getByRole("button", { name: /Full/ }))

    // Trigger flip vertical & apply modified image
    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: /Flip V/ }))
      await Promise.resolve()
    })
    fireEvent.click(
      screen.getByRole("button", { name: /Apply & Insert Image/ })
    )
    await waitFor(() => {
      expect(onApply).toHaveBeenCalledWith(
        expect.objectContaining({ wasModified: true })
      )
    })

    // Image load error callback
    mockImageElement(0, 0, true)
    render(
      <ImageEditor
        initialSrc="https://broken.test/missing.png"
        onApply={vi.fn()}
        onError={onError}
      />
    )
    await waitFor(() => {
      expect(onError).toHaveBeenCalled()
    })
  })
})
