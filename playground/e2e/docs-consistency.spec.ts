import { expect, test } from "@playwright/test"

import { staticPageDefinitions } from "../src/app/page-definitions"

/**
 * Every documentation page must expose the same shape: a Base section, an
 * Alternatives section, and a live-measured Anatomy inspector. This is the gate
 * that keeps the docs consistent as components are added.
 */
const documentedPages = staticPageDefinitions.filter(
  (definition) =>
    (definition.kind === "component" || definition.kind === "new-component") &&
    // The icon explorer is a gallery, not an installable component.
    definition.installable !== false
)

/**
 * Components with no inline measurable root. Two shapes qualify:
 * portal-only overlays whose surface exists only while open, and canvases whose
 * every dimension is supplied by the caller. Anything else must ship anatomy.
 */
const pagesWithoutAnatomy = new Set<string>([
  "alert-dialog",
  "aspect-ratio",
  "carousel",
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

      await expect(
        page.locator(`#${definition.id}-base`),
        `${definition.id} is missing its Base section`
      ).toBeVisible()

      await expect(
        page.locator(`#${definition.id}-alternatives`),
        `${definition.id} is missing its Alternatives section`
      ).toBeVisible()

      if (!pagesWithoutAnatomy.has(definition.id)) {
        const inspector = page.locator("[data-anatomy-inspector]").first()
        await expect(
          inspector,
          `${definition.id} is missing its Anatomy inspector`
        ).toBeVisible()

        // One row per measured variant. Scoped to the spec matrix itself so a
        // previewed table's own rows cannot satisfy this assertion.
        await expect(
          inspector
            .locator("[data-anatomy-spec-matrix] tbody tr")
            .first(),
          `${definition.id} anatomy produced no measured rows`
        ).toBeVisible({ timeout: 10_000 })
      }

      expect(
        consoleErrors,
        `${definition.id} logged console errors`
      ).toEqual([])
    })
  }
})
