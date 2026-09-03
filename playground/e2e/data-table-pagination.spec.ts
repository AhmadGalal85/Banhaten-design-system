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

test("localizes DataTable pagination through explicit messages", async ({
  page,
}) => {
  await page.goto("/#table")
  await expect(
    page.getByRole("heading", { level: 1, name: "Table" })
  ).toBeVisible()

  const example = page.locator("#table-alternative-localized-data-table")
  const footer = example.locator(".ds-data-table__footer")
  const toolbarSummary = footer.locator('[data-slot="toolbar-text"]')
  const paginationCaption = footer.locator(
    '[data-slot="pagination-caption"]'
  )
  const pagination = footer.getByRole("navigation", { name: "الترقيم" })
  const previous = pagination.getByRole("button", {
    name: "الصفحة السابقة",
  })
  const next = pagination.getByRole("button", { name: "الصفحة التالية" })

  await expect(example).toBeVisible()
  await expect(pagination).toHaveAttribute("dir", "rtl")
  await expect(previous).toHaveText("السابق")
  await expect(previous).toBeDisabled()
  await expect(next).toHaveText("التالي")
  await expect(toolbarSummary).toHaveText("عرض 1 إلى 3 من 6 صفوف")
  await expect(paginationCaption).toHaveText("عرض 1 إلى 3 من 6 صفوف")
  await expect(footer).not.toContainText("عرض 1 إلى 10 من 20 نتيجة")
  await expect(pagination).not.toContainText("Previous")
  await expect(pagination).not.toContainText("Next")

  await next.click()

  await expect(toolbarSummary).toHaveText("عرض 4 إلى 6 من 6 صفوف")
  await expect(paginationCaption).toHaveText("عرض 4 إلى 6 من 6 صفوف")
  await expect(footer).not.toContainText("عرض 1 إلى 10 من 20 نتيجة")
  await expect(previous).toBeEnabled()
  await expect(next).toBeDisabled()
})
