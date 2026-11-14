import { expect, test } from "@playwright/test"

import { readFileSync } from "node:fs"

import { staticPageDefinitions } from "../src/app/page-definitions"

const registryIndex = JSON.parse(
  readFileSync(new URL("../../registry/index.json", import.meta.url), "utf8")
) as {
  components: Record<
    string,
    {
      doDont?: unknown[]
      figma?: { components?: { url: string }[]; page: string }
      keyboard?: unknown[]
    }
  >
}

const componentChanges = JSON.parse(
  readFileSync(new URL("../../registry/component-changes.json", import.meta.url), "utf8")
) as { components: Record<string, unknown[]> }

/**
 * Every documentation page must expose the same shape: a When to use section,
 * a Base section, an Alternatives section, and a live-measured Anatomy
 * inspector. This is the gate
 * that keeps the docs consistent as components are added.
 */
const documentedPages = staticPageDefinitions.filter(
  (definition) =>
    (definition.kind === "component" || definition.kind === "new-component") &&
    // The icon explorer is a gallery, not an installable component.
    definition.installable !== false
)

/**
 * Components with no single inline measurable root. Three shapes qualify:
 * portal-only overlays whose surface exists only while open, canvases whose
 * every dimension is supplied by the caller, and installable composition
 * bundles that intentionally aggregate several independent component roots.
 * Anything else must ship anatomy.
 */
const pagesWithoutAnatomy = new Set<string>([
  "alert-dialog",
  "aspect-ratio",
  "carousel",
  "catalog-components",
  "chart",
  "context-menu",
  "file-upload",
  "hover-card",
  "menubar",
  "modal",
  "navigation-menu",
  "popover",
  "resizable",
  "scroll-area",
  "sheet",
  "skeleton",
  "toast",
  "tooltip",
])

test.describe("documentation consistency", () => {
  for (const definition of documentedPages) {
    test(`${definition.id} documents base, anatomy, and alternatives`, async ({
      page,
    }) => {
      const consoleErrors: string[] = []
      page.on("console", (message) => {
        if (message.type() === "error") consoleErrors.push(message.text())
      })
      page.on("pageerror", (error) => consoleErrors.push(String(error)))

      await page.goto(`/#${definition.id}`)

      // Chart uses its preview and family directory as the base and alternatives.
      const baseId = definition.id === "chart" ? "chart-preview" : `${definition.id}-base`
      const alternativesId = definition.id === "chart" ? "chart-directory" : `${definition.id}-alternatives`

      await expect(
        page.locator(`#${baseId}`),
        `${definition.id} is missing its Base section`
      ).toBeVisible()

      await expect(
        page.locator(`#${alternativesId}`),
        `${definition.id} is missing its Alternatives section`
      ).toBeVisible()

      // Lifecycle, tier and since badges sit above the page title.
      await expect(
        page.locator("[data-component-lifecycle]").first(),
        `${definition.id} is missing its lifecycle badges`
      ).toBeVisible()

      // When to use comes from the contract's recommendedFor and avoidWhen,
      // and it leads the page so fit rules come before the API.
      const guidance = page.locator("[data-usage-guidance]").first()
      await expect(
        guidance,
        `${definition.id} is missing its When to use section`
      ).toBeVisible()
      for (const kind of ["use", "avoid"]) {
        await expect(
          guidance.locator(`[data-usage-guidance-list="${kind}"] li`).first(),
          `${definition.id} When to use has no "${kind}" entries`
        ).toBeVisible()
      }

      // Accessibility status comes from registry/accessibility-status.json:
      // automated scan, keyboard, roles and names, RTL, and screen reader.
      await expect(
        page.locator(
          `[data-accessibility-status="${definition.id}"] [data-accessibility-check]`
        ),
        `${definition.id} is missing its Accessibility status rows`
      ).toHaveCount(5)

      // Recent changes come from registry/component-changes.json, newest first,
      // capped at six entries.
      const changes = page.locator(`[data-recent-changes="${definition.id}"]`)
      await expect(
        changes,
        `${definition.id} is missing its Recent changes section`
      ).toBeAttached()
      await expect(changes.locator("[data-recent-change]")).toHaveCount(
        Math.min(componentChanges.components[definition.id]?.length ?? 0, 6)
      )

      if (!pagesWithoutAnatomy.has(definition.id)) {
        const inspector = page.locator("[data-anatomy-inspector]").first()
        await expect(
          inspector,
          `${definition.id} is missing its Anatomy inspector`
        ).toBeVisible()

        // Every component uses one stable measured shape. Variant controls are
        // documented below as alternatives instead of changing anatomy on hover.
        await expect(
          inspector.locator("[data-anatomy-hover-surface]"),
          `${definition.id} anatomy produced no measured output`
        ).toBeVisible({ timeout: 10_000 })
        await expect(
          inspector.locator("[data-anatomy-spec-matrix]")
        ).toHaveCount(0)
      }

      expect(
        consoleErrors,
        `${definition.id} logged console errors`
      ).toEqual([])
    })
  }

  test("Alert anatomy highlights spacing without swapping layouts", async ({
    page,
  }) => {
    await page.goto("/#alert")

    const inspector = page.locator("#alert-anatomy [data-anatomy-inspector]")
    const diagram = inspector.locator("[data-anatomy-hover-diagram]")
    const hoverSurface = diagram.locator("[data-anatomy-hover-surface]")
    const alert = diagram.locator('[data-slot="alert"]')

    await expect(hoverSurface).toBeVisible()
    await expect(inspector.locator("[data-anatomy-spec-matrix]")).toHaveCount(0)
    await expect(alert).toHaveAttribute("data-expandable", "false")

    await inspector.getByRole("button", { name: "3×" }).click()

    const initialBox = await alert.boundingBox()
    expect(initialBox).not.toBeNull()

    await hoverSurface.hover({ position: { x: 54, y: 84 } })
    await expect(
      inspector.locator('[data-anatomy-highlight="part-0"]')
    ).toBeVisible()

    await hoverSurface.hover({ position: { x: 300, y: 12 } })
    await expect(
      inspector.locator('[data-anatomy-highlight="padding-block-start"]')
    ).toBeVisible()

    const finalBox = await alert.boundingBox()
    expect(finalBox).not.toBeNull()
    expect({ height: finalBox?.height, width: finalBox?.width }).toEqual({
      height: initialBox?.height,
      width: initialBox?.width,
    })
  })

  test("Anatomy zoom uses the design-system segmented control", async ({ page }) => {
    await page.goto("/#toggle")

    const inspector = page.locator("#toggle-anatomy [data-anatomy-inspector]")
    const zoom = inspector.getByRole("group", { name: "Diagram zoom" })
    await expect(zoom).toHaveAttribute("data-slot", "segmented-control")
    await expect(zoom).toHaveAttribute("data-density", "compact")

    const oneTime = zoom.getByRole("button", { name: "1×" })
    const threeTimes = zoom.getByRole("button", { name: "3×" })
    await expect(zoom.locator('button[aria-pressed="true"]')).toHaveCount(1)
    await oneTime.click()
    await expect(oneTime).toHaveAttribute("aria-pressed", "true")
    await threeTimes.click()
    await expect(threeTimes).toHaveAttribute("aria-pressed", "true")
    await expect(oneTime).toHaveAttribute("aria-pressed", "false")
  })

  test("Anatomy rulers keep one uniform 2px dotted stroke at 3×", async ({ page }) => {
    await page.goto("/#checkbox")

    const inspector = page.locator("#checkbox-anatomy [data-anatomy-inspector]")
    await expect(inspector.locator("[data-anatomy-hover-surface]")).toBeVisible()
    await inspector.getByRole("button", { name: "3×" }).click()

    const inlineBoundaries = await inspector
      .locator('[data-anatomy-ruler-boundary="inline"]')
      .evaluateAll((nodes) =>
        nodes.map((node) => {
          const style = getComputedStyle(node)
          return {
            offset: node.getAttribute("data-anatomy-ruler-offset"),
            strokeStyle: style.borderInlineStartStyle,
            strokeWidth: style.borderInlineStartWidth,
          }
        })
      )
    const blockBoundaries = await inspector
      .locator('[data-anatomy-ruler-boundary="block"]')
      .evaluateAll((nodes) =>
        nodes.map((node) => {
          const style = getComputedStyle(node)
          return {
            offset: node.getAttribute("data-anatomy-ruler-offset"),
            strokeStyle: style.borderTopStyle,
            strokeWidth: style.borderTopWidth,
          }
        })
      )
    const inlineBaseline = await inspector
      .locator('[data-anatomy-ruler-baseline="inline"]')
      .evaluate((node) => {
        const style = getComputedStyle(node)
        return {
          strokeStyle: style.borderBottomStyle,
          strokeWidth: style.borderBottomWidth,
        }
      })

    expect(inlineBoundaries.length).toBeGreaterThan(2)
    expect(blockBoundaries.length).toBeGreaterThan(2)
    expect(
      new Set(inlineBoundaries.map((boundary) => boundary.offset)).size
    ).toBe(inlineBoundaries.length)
    expect(
      new Set(blockBoundaries.map((boundary) => boundary.offset)).size
    ).toBe(blockBoundaries.length)
    expect(
      [...inlineBoundaries, ...blockBoundaries].every(
        (boundary) =>
          boundary.strokeStyle === "dotted" && boundary.strokeWidth === "2px"
      )
    ).toBe(true)
    expect(inlineBaseline).toEqual({
      strokeStyle: "dotted",
      strokeWidth: "2px",
    })
  })

  // Every contract with a keyboard table shows all of its rows on the page.
  for (const [componentId, component] of Object.entries(registryIndex.components)) {
    const rows = component.keyboard?.length ?? 0
    if (rows === 0) continue

    test(`${componentId} shows its keyboard table`, async ({ page }) => {
      await page.goto(`/#${componentId}`)
      const table = page.locator(`[data-keyboard-table="${componentId}"]`)
      await expect(table, `${componentId} is missing its Keyboard section`).toBeVisible()
      await expect(table.locator("tbody tr")).toHaveCount(rows)
    })
  }

  // Every contract with do/don't pairs shows each pair on its page.
  for (const [componentId, component] of Object.entries(registryIndex.components)) {
    const pairs = component.doDont?.length ?? 0
    if (pairs === 0) continue

    test(`${componentId} shows its do and don't pairs`, async ({ page }) => {
      await page.goto(`/#${componentId}`)
      const section = page.locator(`[data-do-dont="${componentId}"]`)
      await expect(section, `${componentId} is missing its Do and don't section`).toBeVisible()
      await expect(section.locator("[data-do-dont-pair]")).toHaveCount(pairs)
      await expect(section.locator('[data-do-dont-card="do"]')).toHaveCount(pairs)
      await expect(section.locator('[data-do-dont-card="dont"]')).toHaveCount(pairs)
    })
  }

  // Every contract with Figma links shows each main component and the page.
  for (const [componentId, component] of Object.entries(registryIndex.components)) {
    if (!component.figma) continue
    const urls = [
      ...(component.figma.components ?? []).map((entry) => entry.url),
      component.figma.page,
    ]

    test(`${componentId} links to Figma`, async ({ page }) => {
      await page.goto(`/#${componentId}`)
      const links = page.locator(`[data-component-figma="${componentId}"] a`)
      await expect(links).toHaveCount(urls.length)
      for (const [index, url] of urls.entries()) {
        await expect(links.nth(index)).toHaveAttribute("href", url)
      }
    })
  }
})
