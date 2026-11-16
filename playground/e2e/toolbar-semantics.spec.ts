import { expect, test } from "@playwright/test"

test("uses group semantics and preserves native tab order", async ({
  browserName,
  page,
}) => {
  await page.goto("/#toolbar")
  await expect(
    page.getByRole("heading", { level: 1, name: "Toolbar" })
  ).toBeVisible()

  const fixture = page.locator("#toolbar-alternative-filter-fields")
  const group = fixture.getByRole("group", { name: "Style 01 toolbar" })
  const search = fixture.getByRole("searchbox", { name: "Find an order" })
  const status = fixture.getByRole("button", { exact: true, name: "Atrib" })
  const owner = fixture.getByRole("button", { exact: true, name: "On the way" })
  const filters = fixture.getByRole("button", { exact: true, name: "Filters" })
  const value = fixture.getByRole("button", { exact: true, name: "Cash" })

  await expect(group).toBeVisible()
  await expect(fixture.getByRole("toolbar")).toHaveCount(0)

  await search.focus()
  await expect(search).toBeFocused()

  const tabKey = browserName === "webkit" ? "Alt+Tab" : "Tab"
  for (const control of [status, owner, filters, value]) {
    await page.keyboard.press(tabKey)
    await expect(control).toBeFocused()
  }
})
