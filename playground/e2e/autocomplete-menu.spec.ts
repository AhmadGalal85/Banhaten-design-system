import { expect, test, type Locator, type Page } from "@playwright/test"

// The menu must hang from the whole field frame: same width, same start and
// end edges, in both directions. It used to anchor to the inner text box, so
// it started after the search icon and cut off every option label.

async function openAndMeasure(page: Page, field: Locator) {
  await field.scrollIntoViewIfNeeded()
  // The Modes demo renders some menus already open. Clicking an open field
  // currently closes its menu, so only click the closed ones.
  if ((await field.getAttribute("aria-expanded")) !== "true") {
    await field.click()
  }
  await expect(field).toHaveAttribute("aria-expanded", "true")
  await expect(field).toHaveAttribute("aria-controls", /.+/)

  const menuId = await field.getAttribute("aria-controls")
  const menu = page.locator(`[id="${menuId}"]`)
  await expect(menu).toBeVisible()

  const surface = field.locator(
    "xpath=ancestor::*[@data-slot='input-surface'][1]"
  )

  // Popover entrance animations scale the menu; wait until its box settles.
  await expect
    .poll(async () => {
      const [fieldBox, menuBox] = await Promise.all([
        surface.boundingBox(),
        menu.boundingBox(),
      ])
      if (!fieldBox || !menuBox) return null

      return {
        start: Math.round(menuBox.x - fieldBox.x),
        end: Math.round(menuBox.x + menuBox.width - (fieldBox.x + fieldBox.width)),
      }
    })
    .toEqual({ start: 0, end: 0 })

  const clippedLabels = await menu
    .locator("[role='option'] [data-slot*='label']")
    .evaluateAll((labels) =>
      labels.filter((label) => label.scrollWidth > label.clientWidth + 1).length
    )
  expect(clippedLabels).toBe(0)
}

test("Autocomplete menu lines up with the field in LTR and RTL", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.goto("/#autocomplete")
  await expect(
    page.getByRole("heading", { level: 1, name: "Autocomplete" })
  ).toBeVisible()

  const fields = page
    .locator("#autocomplete-alternative-modes")
    .getByRole("combobox")
  await expect(fields).toHaveCount(4)

  for (let index = 0; index < 4; index += 1) {
    await openAndMeasure(page, fields.nth(index))
  }
})
