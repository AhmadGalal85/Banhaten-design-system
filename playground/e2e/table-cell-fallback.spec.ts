import { expect, test } from "@playwright/test"

test("renders safe row values for columns configured by id", async ({ page }) => {
  await page.goto("/#table")
  await expect(
    page.getByRole("heading", { level: 1, name: "Table" })
  ).toBeVisible()

  const example = page.locator("#table-alternative-keyed-values")
  const table = example.getByRole("table")

  await expect(example).toBeVisible()
  await expect(table.getByRole("columnheader", { name: "Reference" })).toBeVisible()
  await expect(table.getByRole("columnheader", { name: "Amount" })).toBeVisible()

  const rows = table.locator("tbody tr")
  await expect(rows).toHaveCount(2)
  await expect(rows.nth(0).getByRole("cell")).toHaveText([
    "INV-1042",
    "1250",
  ])
  await expect(rows.nth(1).getByRole("cell")).toHaveText([
    "INV-1043",
    "0",
  ])
})
