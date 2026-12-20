import { expect, test, type Page } from "@playwright/test"
import AxeBuilder from "@axe-core/playwright"

import {
  staticPageDefinitions,
  type StaticPageDefinition,
} from "../src/app/page-definitions"

// Lazy pages compile on first visit; on a busy dev server that can take more than
// the default 5s, so the sweeps wait longer for the loading status to clear.
const lazyPageTimeout = 20_000

const requestedAuditIds = new Set(
  (process.env.COMPONENT_AUDIT_IDS ?? "")
    .split(",")
    .map((id) => id.trim())
    .filter(Boolean)
)
const componentDefinitions = staticPageDefinitions.filter(
  (definition) =>
    (definition.kind === "component" || definition.kind === "new-component") &&
    (requestedAuditIds.size === 0 || requestedAuditIds.has(definition.id))
)

test.describe("component quality sweep", () => {
  test("every component route has no automated accessibility violations", async ({
    browserName,
    page,
  }) => {
    test.skip(browserName !== "chromium", "Axe is browser-engine independent")
    test.setTimeout(480_000)
    // Axe should measure settled colors, not text caught mid fade-in (live
    // demos such as Thinking Reasoning keep fading new steps in). The config's
    // `reducedMotion` key has no effect, so emulate it here.
    await page.emulateMedia({ reducedMotion: "reduce" })
    const failures: string[] = []

    for (const definition of componentDefinitions) {
      await test.step(definition.id, async () => {
        await openComponent(page, definition)
        const results = await new AxeBuilder({ page })
          .include("main#main-content")
          .analyze()

        for (const violation of results.violations) {
          const targetDetails: string[] = []
          for (const node of violation.nodes.slice(0, 3)) {
            let detail = node.target.join(" ")
            if (
              process.env.COMPONENT_AUDIT_DETAILS === "true" &&
              typeof node.target[0] === "string"
            ) {
              const renderedHtml = await page
                .locator(node.target[0])
                .first()
                .evaluate((element) => element.outerHTML)
              detail = `${detail} ${renderedHtml}`
            }
            targetDetails.push(detail)
          }
          const targets = targetDetails.join("; ")
          failures.push(
            `${definition.id}: ${violation.id} (${violation.impact ?? "unknown"}) — ${violation.help} [${targets}]`
          )
        }
      })
    }

    expect(failures, "component accessibility failures").toEqual([])
  })

  test("every component route inherits RTL and stays viewport-safe at 324px", async ({
    browserName,
    page,
  }) => {
    test.skip(browserName !== "chromium", "Covered once across the complete catalog")
    test.setTimeout(480_000)
    await page.setViewportSize({ width: 324, height: 900 })
    const failures: string[] = []

    for (const definition of componentDefinitions) {
      await test.step(definition.id, async () => {
        await openComponent(page, definition, true)
        const preview = await canonicalPreview(page, definition)
        await expect(preview).toBeVisible()

        const measurement = await preview.evaluate(
          (previewElement, includeDetails) => ({
            direction: getComputedStyle(previewElement).direction,
            documentOverflow:
              document.documentElement.scrollWidth -
              document.documentElement.clientWidth,
            offenders: includeDetails
              ? [...document.querySelectorAll<HTMLElement>("body *")]
                  .map((element) => {
                    const bounds = element.getBoundingClientRect()
                    return {
                      bounds: `${Math.round(bounds.left)}..${Math.round(bounds.right)} (${Math.round(bounds.width)}px)`,
                      className: String(element.className),
                      outsideBy: Math.max(
                        0,
                        -bounds.left,
                        bounds.right - document.documentElement.clientWidth
                      ),
                      parentClassName: String(element.parentElement?.className ?? ""),
                      scrollWidth: element.scrollWidth,
                      selector: `${element.tagName.toLowerCase()}${element.id ? `#${element.id}` : ""}${element.dataset.slot ? `[data-slot=${element.dataset.slot}]` : ""}`,
                    }
                  })
                  .filter(({ outsideBy }) => outsideBy > 1)
                  .sort((a, b) => b.outsideBy - a.outsideBy)
                  .slice(0, 20)
              : [],
          }),
          process.env.COMPONENT_AUDIT_DETAILS === "true"
        )

        if (measurement.direction !== "rtl") {
          failures.push(`${definition.id}: canonical preview direction is ${measurement.direction}`)
        }
        if (measurement.documentOverflow > 1) {
          failures.push(
            `${definition.id}: document overflows the 324px viewport by ${measurement.documentOverflow}px${measurement.offenders.length > 0 ? ` — ${JSON.stringify(measurement.offenders)}` : ""}`
          )
        }
      })
    }

    expect(failures, "component RTL/containment failures").toEqual([])
  })
})

test.describe("component visual baseline", () => {
  for (const definition of componentDefinitions) {
    test(`${definition.id} visual baseline`, async ({ page }) => {
      // Let timer-driven demos finish before capture. Other previews, such as
      // Confetti, show different content when reduced motion is enabled.
      if (["streaming-text", "task-list", "thinking-reasoning"].includes(definition.id)) {
        await page.emulateMedia({ reducedMotion: "reduce" })
      }
      await page.setViewportSize({ width: 1440, height: 1000 })
      await openComponent(page, definition)
      const preview = await canonicalPreview(page, definition)
      await expect(preview).toBeVisible()
      await expect(preview).toHaveScreenshot(`${definition.id}-base-card.png`, {
        animations: "disabled",
        caret: "hide",
        maxDiffPixelRatio: 0.01,
      })
    })
  }
})

async function canonicalPreview(page: Page, definition: StaticPageDefinition) {
  // Every component page renders a Preview card; wait for it instead of
  // checking once, or a slow page falls through to the whole main column.
  const baseCard = page.locator(`#${definition.id}-base-card`).first()
  try {
    await baseCard.waitFor({ state: "visible", timeout: lazyPageTimeout })
    return baseCard
  } catch {
    const registryDocs = page
      .locator(`[data-registry-component-docs="${definition.id}"]`)
      .first()
    if (await registryDocs.count()) return registryDocs
    return page.locator("main#main-content")
  }
}

async function openComponent(
  page: Page,
  definition: StaticPageDefinition,
  rtl = false
) {
  const href = rtl ? `/?dir=rtl#${definition.id}` : `/${definition.href}`
  await page.goto(href, { waitUntil: "domcontentloaded" })
  await expect(page).toHaveTitle(`${definition.label} – Banhaten design system`)
  await expect(
    page.getByRole("status", { name: "Loading playground page" })
  ).toHaveCount(0, { timeout: lazyPageTimeout })
  await expect(
    page.getByRole("status", { name: "Loading component examples" })
  ).toHaveCount(0, { timeout: lazyPageTimeout })
  await page.evaluate(async () => {
    await document.fonts.ready
    await new Promise<void>((resolve) => {
      requestAnimationFrame(() => requestAnimationFrame(() => resolve()))
    })
  })
}
