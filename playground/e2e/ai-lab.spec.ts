import { expect, test, type Locator, type Page } from "@playwright/test"

// Layout and motion that only a real browser can show. Component behavior is
// covered by the unit tests in src/test/ai; these read the AI Lab's cases.
// Each test sets its own motion preference: the config's top-level
// `reducedMotion` key is not a Playwright Test option and has no effect.

const labCase = (page: Page, id: string) => page.locator(`[data-lab-case="${id}"]`)

async function addReasoningSteps(page: Page, count: number) {
  const addStep = labCase(page, "reasoning-manual").getByRole("button", { name: /Add step/ })
  for (let step = 0; step < count; step += 1) await addStep.click()
}

/** Distance from the top of an element's case, unaffected by page scroll. */
const offsetInCase = (locator: Locator) =>
  locator.evaluate(
    (element) =>
      element.getBoundingClientRect().top -
      element.closest("[data-lab-case]")!.getBoundingClientRect().top
  )

test.describe("AI Lab layout", () => {
  test.beforeEach(async ({ page }) => {
    // Layout is judged once motion settles, so transitions finish at once.
    await page.emulateMedia({ reducedMotion: "reduce" })
    await page.goto("/#ai-lab")
    await expect(page.getByRole("heading", { level: 1, name: "AI Lab" })).toBeVisible()
  })

  test("caps streaming reasoning and keeps the newest step above the fade", async ({ page }) => {
    await addReasoningSteps(page, 7)
    const viewport = labCase(page, "reasoning-manual").locator(
      '[data-slot="thinking-reasoning-viewport"]'
    )
    await expect(viewport).toHaveAttribute("data-capped", "true")

    const layout = await viewport.evaluate((element) => {
      const style = getComputedStyle(element)
      const steps = element.querySelectorAll('[data-slot="thinking-reasoning-step"]')
      const newest = steps[steps.length - 1].getBoundingClientRect()
      const box = element.getBoundingClientRect()
      return {
        bottom: box.bottom,
        fade: Number.parseFloat(style.getPropertyValue("--thinking-reasoning-fade")),
        height: box.height,
        maxHeight: Number.parseFloat(style.getPropertyValue("--thinking-reasoning-max-height")),
        newestBottom: newest.bottom,
        newestTop: newest.top,
        steps: steps.length,
        top: box.top,
        transform: getComputedStyle(element.firstElementChild!).transform,
      }
    })
    const context = JSON.stringify(layout)

    expect(layout.maxHeight, context).toBeGreaterThan(0)
    expect(Math.abs(layout.height - layout.maxHeight), context).toBeLessThan(1)
    expect(layout.newestTop, context).toBeGreaterThanOrEqual(layout.top)
    expect(layout.newestBottom, context).toBeLessThanOrEqual(layout.bottom - layout.fade + 1)
  })

  test("reserves the block height so content below stays put as it folds", async ({ page }) => {
    await addReasoningSteps(page, 4)
    const reserve = labCase(page, "reasoning-reserve")
    const anchor = reserve.locator("[data-lab-anchor]")
    const before = await offsetInCase(anchor)

    await labCase(page, "reasoning-manual").getByRole("button", { name: "Finish" }).click()
    await expect(reserve.locator('[data-slot="thinking-reasoning"]')).toHaveAttribute(
      "data-state",
      "done"
    )
    await expect(reserve.locator('[data-slot="thinking-reasoning-viewport"]')).toHaveCount(0)

    expect(Math.abs((await offsetInCase(anchor)) - before)).toBeLessThan(1)
  })

  test("trails the caret at the end edge of RTL text", async ({ page }) => {
    const text = labCase(page, "streaming-rtl").locator('[data-slot="streaming-text"]')
    await expect(text).toHaveAttribute("data-state", "complete")

    const edges = await text.locator('[data-slot="streaming-text-caret"]').evaluate((caret) => {
      const node = caret.previousSibling
      if (!(node instanceof Text) || node.length === 0) {
        throw new Error("Expected the revealed text right before the caret")
      }
      const range = document.createRange()
      range.setStart(node, node.length - 1)
      range.setEnd(node, node.length)
      const last = range.getBoundingClientRect()
      const box = caret.getBoundingClientRect()
      // Arabic font ascenders make a text range taller than the 1em caret.
      // The centers must sit on the same line, regardless of the engine's font box.
      return { caretRight: box.right, caretY: box.top + box.height / 2, lastLeft: last.left, lastY: last.top + last.height / 2 }
    })

    // The end of an Arabic line is its left edge.
    expect(edges.caretRight).toBeLessThanOrEqual(edges.lastLeft + 1)
    expect(Math.abs(edges.caretY - edges.lastY)).toBeLessThan(8)
  })
})

test.describe("AI Lab motion", () => {
  test("sweeps the shimmer from right to left in RTL", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" })
    await page.goto("/#ai-lab")

    await expect(
      labCase(page, "thinking-rtl").locator('[data-slot="shimmer-text"]')
    ).toHaveCSS("animation-name", "bh-shimmer-text-rtl")
    await expect(
      labCase(page, "thinking-default").locator('[data-slot="shimmer-text"]').first()
    ).toHaveCSS("animation-name", "bh-shimmer-text")
  })
})
