import { expect, test } from "@playwright/test"

import { readFileSync } from "node:fs"

import { staticPageDefinitions } from "../src/app/page-definitions"

const registryIndex = JSON.parse(
  readFileSync(new URL("../../registry/index.json", import.meta.url), "utf8")
) as {
  components: Record<
    string,
    {
      figma?: { components?: { url: string }[]; page: string }
      keyboard?: unknown[]
    }
  >
}

const changelogReleases = (
  readFileSync(new URL("../../CHANGELOG.md", import.meta.url), "utf8").match(/^## /gm) ?? []
).length

/**
 * Every documentation page must expose the same shape, in the same order:
 * Preview (#<id>-base), Installation, Examples (#<id>-alternatives), API
 * Reference and Accessibility. This is the gate
 * that keeps the docs consistent as components are added.
 */
const sectionOrder = [
  "base",
  "installation",
  "alternatives",
  "api",
  "accessibility",
]
const documentedPages = staticPageDefinitions.filter(
  (definition) =>
    (definition.kind === "component" || definition.kind === "new-component") &&
    // The icon explorer is a gallery, not an installable component.
    definition.installable !== false
)

test.describe("documentation consistency", () => {
  for (const definition of documentedPages) {
    test(`${definition.id} documents preview, examples and reference`, async ({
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

      // The Copy page menu sits beside the page title.
      await expect(
        page.locator("[data-copy-page]").first(),
        `${definition.id} is missing its Copy page menu`
      ).toBeVisible()

      // Sections the page has must appear in the documented order. Chart
      // builds its own page and only shares the registry sections.
      if (definition.id !== "chart") {
        const presentOrder = await page.evaluate(
          ({ id, order }) =>
            order.filter((key) => document.getElementById(`${id}-${key}`)),
          { id: definition.id, order: sectionOrder }
        )
        const domOrder = await page.evaluate(
          ({ id, keys }) =>
            keys
              .map((key) => ({ key, node: document.getElementById(`${id}-${key}`)! }))
              .sort((a, b) =>
                a.node.compareDocumentPosition(b.node) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1
              )
              .map((entry) => entry.key),
          { id: definition.id, keys: presentOrder }
        )
        expect(domOrder, `${definition.id} sections are out of order`).toEqual(presentOrder)
      }


      // Accessibility status comes from registry/accessibility-status.json:
      // automated scan, keyboard, roles and names, RTL, and screen reader.
      await expect(
        page.locator(
          `[data-accessibility-status="${definition.id}"] [data-accessibility-check]`
        ),
        `${definition.id} is missing its Accessibility status rows`
      ).toHaveCount(5)

      // The pages stay terse: no Anatomy, When to use, Do and don't or Recent changes section.
      await expect(page.locator(`#${definition.id}-anatomy`)).toHaveCount(0)
      await expect(page.locator(`#${definition.id}-when-to-use`)).toHaveCount(0)
      await expect(page.locator(`#${definition.id}-changes`)).toHaveCount(0)
      await expect(page.locator(`#${definition.id}-do-dont`)).toHaveCount(0)

      expect(
        consoleErrors,
        `${definition.id} logged console errors`
      ).toEqual([])
    })
  }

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

  test("Copy page copies the page's markdown", async ({ page, context, browserName }) => {
    if (browserName === "chromium") {
      await context.grantPermissions(["clipboard-read", "clipboard-write"])
    }
    await page.goto("/#button")
    const copyPage = page.locator("[data-copy-page]").first()

    await expect(copyPage).toHaveAccessibleName("Copy page")
    await copyPage.click()
    await expect(copyPage).toHaveAccessibleName("Copied")
    if (browserName === "chromium") {
      expect(await page.evaluate(() => navigator.clipboard.readText())).toMatch(/^# Button/)
    } else {
      // Exercise the native clipboard without a permission WebKit and Firefox lack.
      await page.evaluate(() => {
        const field = document.createElement("textarea")
        field.setAttribute("aria-label", "Pasted documentation")
        document.body.append(field)
        field.focus()
      })
      await page.keyboard.press("ControlOrMeta+v")
      await expect(page.getByLabel("Pasted documentation")).toHaveValue(/^# Button/)
    }
  })

  test("the Changelog page lists every release in CHANGELOG.md", async ({ page }) => {
    await page.goto("/#changelog")
    await expect(page.getByRole("heading", { level: 1, name: "Changelog" })).toBeVisible()
    await expect(page.locator("[data-changelog-release]")).toHaveCount(changelogReleases)
    await expect(page.locator("#changelog-unreleased")).toBeVisible()
  })
})
