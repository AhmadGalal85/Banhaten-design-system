import { expect, test, type Locator, type Page } from "@playwright/test"

// The menu must hang from the whole field frame: same width, same start and
// end edges, in both directions. It used to anchor to the inner text box, so
// it started after the search icon and cut off every option label.

async function openAndMeasure(page: Page, field: Locator) {
  await field.scrollIntoViewIfNeeded()
  // The Modes demo renders some menus already open; clicking them must keep
  // them open.
  await field.click()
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

// Focus opened the menu, Radix then saw that same focus as an outside
// interaction and closed it, and the click opened it again: a visible
// open-close-open flicker. Pressing an already open field closed it for good.
test("Autocomplete menu opens once on click and stays open", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.goto("/#autocomplete")
  await expect(
    page.getByRole("heading", { level: 1, name: "Autocomplete" })
  ).toBeVisible()

  const field = page.getByRole("combobox").first()
  await field.scrollIntoViewIfNeeded()
  await expect(field).toHaveAttribute("aria-expanded", "false")

  await field.evaluate((element) => {
    const changes: string[] = []
    new MutationObserver(() => {
      changes.push(element.getAttribute("aria-expanded") ?? "")
    }).observe(element, { attributeFilter: ["aria-expanded"] })
    Object.assign(window, { __expandedChanges: changes })
  })

  const readChanges = () =>
    page.evaluate(
      () => (window as unknown as { __expandedChanges: string[] }).__expandedChanges
    )

  // Hold the press like a person does, so the focus and the click land in
  // separate frames.
  const box = await field.boundingBox()
  if (!box) throw new Error("Autocomplete field has no box")
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
  await page.mouse.down()
  await page.waitForTimeout(120)
  await page.mouse.up()
  await expect(field).toHaveAttribute("aria-expanded", "true")
  await page.waitForTimeout(200)
  expect(await readChanges()).toEqual(["true"])

  // Pressing the open field keeps it open.
  await page.mouse.down()
  await page.waitForTimeout(120)
  await page.mouse.up()
  await page.waitForTimeout(200)
  await expect(field).toHaveAttribute("aria-expanded", "true")
  expect(await readChanges()).toEqual(["true"])

  // A press outside still closes it.
  await page.mouse.click(4, 4)
  await expect(field).toHaveAttribute("aria-expanded", "false")
})
