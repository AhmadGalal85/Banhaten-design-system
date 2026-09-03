import { expect, test } from "@playwright/test"

test("keeps the DataTable footer and Pagination caption on the measured range", async ({
  page,
}) => {
  await page.goto("/#table")
  await expect(
    page.getByRole("heading", { level: 1, name: "Table" })
  ).toBeVisible()

  const example = page.locator("#table-alternative-data-table")
  const footer = example.locator(".ds-data-table__footer")
  const toolbarSummary = footer.locator('[data-slot="toolbar-text"]')
  const paginationCaption = footer.locator(
    '[data-slot="pagination-caption"]'
  )

  await expect(toolbarSummary).toHaveText("Showing 1 to 3 of 6 rows")
  await expect(paginationCaption).toHaveText("Showing 1 to 3 of 6 rows")
  await expect(footer).not.toContainText("Showing 1 to 10 of 20 results")

  await footer.getByRole("button", { name: "Page 2" }).click()

  await expect(toolbarSummary).toHaveText("Showing 4 to 6 of 6 rows")
  await expect(paginationCaption).toHaveText("Showing 4 to 6 of 6 rows")
  await expect(footer).not.toContainText("Showing 1 to 10 of 20 results")
})
