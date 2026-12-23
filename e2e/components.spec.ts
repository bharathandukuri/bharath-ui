import { expect, test } from "@playwright/test"

test.describe("bharath-ui docs & components E2E", () => {
  test("navigation, centered Ctrl+K command menu, and D theme shortcut", async ({
    page,
  }) => {
    await page.goto("/")
    await expect(
      page.getByRole("heading", { name: "bharath-ui" })
    ).toBeVisible()

    // Toggle dark mode with D keyboard shortcut
    const initialDark = await page.evaluate(() =>
      document.documentElement.classList.contains("dark")
    )
    await page.keyboard.press("d")
    const afterDark = await page.evaluate(() =>
      document.documentElement.classList.contains("dark")
    )
    expect(afterDark).toBe(!initialDark)
    await page.keyboard.press("d")

    // Open Ctrl+K command menu and verify centered alignment inside viewport
    await page.keyboard.press("Control+k")
    const dialog = page.getByRole("dialog")
    await expect(dialog).toBeVisible()

    const box = await dialog.boundingBox()
    const viewport = page.viewportSize()!
    expect(box).not.toBeNull()
    const centerX = box!.x + box!.width / 2
    const centerY = box!.y + box!.height / 2
    expect(Math.abs(centerX - viewport.width / 2)).toBeLessThan(20)
    expect(Math.abs(centerY - viewport.height / 2)).toBeLessThan(40)

    await page.getByPlaceholder("Type a command or search...").fill("Image")
    await page.keyboard.press("Enter")
    await expect(page).toHaveURL(/\/docs\/components\/image-editor/)
  })

  test("Code Block: Shiki highlighting, copy button, diff lines, View Code, and Expand Code", async ({
    page,
  }) => {
    await page.goto("/docs/components/code-block")
    await expect(
      page
        .locator('[data-slot="code-block-title"]')
        .filter({ hasText: "components/counter.tsx" })
    ).toBeVisible()

    // Diff variants inside composable example
    await expect(
      page.locator('[data-slot="code-block-line"][data-variant="added"]').first()
    ).toBeVisible()

    // Copy button state transition
    const copyBtn = page
      .locator('[data-slot="code-block-copy-button"]')
      .first()
    await copyBtn.click()
    await expect(copyBtn).toHaveAttribute("data-copied", "true")

    // Docked View Code & Hide Code toggle
    await page.getByRole("button", { name: "View Code" }).first().click()
    await expect(
      page.getByRole("button", { name: "Hide Code" })
    ).toBeVisible()
    await page.getByRole("button", { name: "Hide Code" }).click()
    await expect(
      page.getByRole("button", { name: "View Code" }).first()
    ).toBeVisible()

    // Manual installation Expand Code works
    await page.getByRole("tab", { name: "Manual" }).click()
    const expandBtn = page.getByRole("button", { name: "Expand Code" }).first()
    await expect(expandBtn).toBeVisible()
    await expandBtn.click()
    await expect(
      page.getByRole("button", { name: "Collapse Code" }).first()
    ).toBeVisible()
  })

  test("Mermaid Renderer: renders SVG, switches diagrams, handles syntax errors, and opens expand modal", async ({
    page,
  }) => {
    await page.goto("/docs/components/mermaid-renderer")

    await expect(
      page.locator('[data-slot="mermaid-diagram"] svg').first()
    ).toBeVisible({ timeout: 10_000 })

    await page.getByRole("button", { name: "Sequence" }).click()
    await expect(
      page.locator('[data-slot="mermaid-diagram"] svg').first()
    ).toContainText("ImageEditor")

    // Custom error fallback in second example (scoped inside preview card)
    const secondPreview = page.locator('[data-slot="preview"]').nth(1)
    await secondPreview
      .getByRole("button", { name: "Trigger Syntax Error" })
      .click()
    await expect(
      secondPreview
        .locator('[data-slot="mermaid-renderer"]')
        .getByText("Custom Error Slot")
    ).toBeVisible()
    await secondPreview.getByRole("button", { name: "Valid Diagram" }).click()
    await expect(
      secondPreview
        .locator('[data-slot="mermaid-renderer"]')
        .getByText("Custom Error Slot")
    ).toBeHidden()

    // Expand modal + SVG button
    await page
      .locator('[data-slot="mermaid-renderer"]')
      .first()
      .getByRole("button", { name: "Expand diagram" })
      .click()
    await expect(page.getByRole("dialog")).toBeVisible()
    await expect(page.getByRole("button", { name: "SVG" })).toBeVisible()
  })

  test("Image Editor: renders sample, drags crop handle, sets custom ratio, rotates/flips/resets, exports, and opens dialog", async ({
    page,
  }) => {
    await page.goto("/docs/components/image-editor")

    const previewImg = page.locator('[data-slot="image-editor-stage"] img')
    await expect(previewImg).toBeVisible()
    const dims = await previewImg.evaluate((el: HTMLImageElement) => ({
      complete: el.complete,
      naturalWidth: el.naturalWidth,
      naturalHeight: el.naturalHeight,
    }))
    expect(dims.complete).toBe(true)
    expect(dims.naturalWidth).toBeGreaterThan(0)

    // Pointer drag on crop handle SE updates dimensions
    const seHandle = page.locator('[data-crop-handle="se"]')
    const hBox = (await seHandle.boundingBox())!
    await page.mouse.move(hBox.x + hBox.width / 2, hBox.y + hBox.height / 2)
    await page.mouse.down()
    await page.mouse.move(hBox.x - 40, hBox.y - 30)
    await page.mouse.up()
    await expect(page.getByRole("button", { name: /Full/ })).toBeVisible()

    // Custom W:H inputs
    await page.getByRole("button", { name: "Custom" }).click()
    await page.getByLabel("Custom ratio width").fill("4")
    await page.getByLabel("Custom ratio height").fill("5")

    // Rotate 90deg swaps dimensions 960x540 -> 540x960
    await page.getByRole("button", { name: /Rotate/ }).click()
    await expect(page.getByText("540 × 960px").first()).toBeVisible()

    // Flip H & Reset edits inside editor
    await page.getByRole("button", { name: /Flip H/ }).click()
    await page
      .locator('[data-slot="image-editor-toolbar"]')
      .getByRole("button", { name: "Reset" })
      .click()
    await expect(page.getByText("960 × 540px").first()).toBeVisible()

    // Pick 1:1 preset and Export Output
    await page.getByRole("button", { name: "1:1" }).click()
    await page.getByRole("button", { name: "Export Output" }).click()
    await expect(page.getByText("onApply Output")).toBeVisible()

    // Dialog mode opens with sample
    await page.getByRole("button", { name: "Open with Sample" }).click()
    await expect(page.getByRole("dialog")).toBeVisible()
    await expect(
      page.getByRole("dialog").locator('[data-slot="image-editor-stage"] img')
    ).toBeVisible()
  })

  test("Markdown Preview: KaTeX, Mermaid SVG, interactive task checkboxes, Sans/Serif, Reset, and asset lightbox", async ({
    page,
  }) => {
    await page.goto("/docs/components/markdown-preview")

    await expect(page.locator(".katex").first()).toBeVisible()
    const secondTask = page.locator("button.task-check").nth(1)
    await expect(secondTask).toHaveAttribute("aria-checked", "false")
    await secondTask.click()
    await expect(secondTask).toHaveAttribute("aria-checked", "true")

    await page.getByRole("button", { name: "Reset" }).click()
    await expect(secondTask).toHaveAttribute("aria-checked", "false")

    await page.getByRole("button", { name: "Serif" }).click()
    await expect(page.locator('[data-font="serif"]')).toBeVisible()

    // Second example asset:banner image lightbox
    const bannerBtn = page.getByRole("button", {
      name: /View full-size image: Embedded Banner/,
    })
    await expect(bannerBtn).toBeVisible()
    await bannerBtn.click()
    await expect(page.getByRole("dialog")).toBeVisible()
  })

  test("Markdown Toolbar: formatting buttons, Enter continuation, Link dialog, presets, and status bar", async ({
    page,
  }) => {
    await page.goto("/docs/components/markdown-toolbar")

    const textarea = page.getByPlaceholder("Write Markdown here...")
    await expect(textarea).toBeVisible()

    await textarea.click()
    await page.getByRole("button", { name: "Insert Link" }).click()
    const dialog = page.getByRole("dialog")
    await expect(dialog).toBeVisible()
    await dialog.getByLabel(/URL/).fill("https://bharath-ui.vercel.app")
    await dialog.getByLabel(/Text to Display/).fill("Registry Site")
    await dialog.getByRole("button", { name: "Insert Link" }).click()

    await expect(textarea).toHaveValue(
      /\[Registry Site\]\(https:\/\/bharath-ui\.vercel\.app\)/
    )

    // Bold toolbar button updates status bar & Markdown preview
    await page.getByRole("button", { name: "Bold" }).first().click()
    await expect(textarea).toHaveValue(/\*\*bold text\*\*/)
    await expect(
      page.locator('[data-slot="markdown-status-bar"]').first()
    ).toContainText("words")

    // Enter continues bullet list inside textarea
    await textarea.fill("- live item")
    await textarea.press("End")
    await textarea.press("Enter")
    await expect(textarea).toHaveValue("- live item\n- ")

    // Preset switch
    await page.getByRole("button", { name: "minimal" }).click()
    await expect(
      page.getByRole("button", { name: "Heading 1" })
    ).toBeHidden()
  })
})
