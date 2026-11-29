import { expect, test } from "@playwright/test"

import { readFileSync } from "node:fs"

/**
 * The Overview cards show "N examples" from page-example-counts.json. Examples
 * are built when a page renders, so this is where a stale number is caught.
 * A page counts the cards in its Examples section; chart pages, which have
 * none, count every example card on the page.
 */
const pageExampleCounts = JSON.parse(
  readFileSync(new URL("../src/app/page-example-counts.json", import.meta.url), "utf8")
) as Record<string, number>

test.describe("overview example counts", () => {
  for (const [pageId, expected] of Object.entries(pageExampleCounts)) {
    test(`${pageId} has the example count the Overview shows`, async ({ page }) => {
      await page.goto(`/#${pageId}`)
      const cards = page.locator("[data-docs-content] [data-docs-example]")
      await expect(cards.first()).toBeVisible()
      const examples = (await page.locator(`#${pageId}-alternatives`).count())
        ? page.locator(`#${pageId}-alternatives [data-docs-example]`)
        : cards
      await expect(
        examples,
        `${pageId} changed its examples: set it to the new count in src/app/page-example-counts.json`
      ).toHaveCount(expected)
    })
  }
})
