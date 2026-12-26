import { expect, test, type Locator, type Page } from "@playwright/test"

type Point = { x: number; y: number }

const content = (page: Page) =>
  page.locator('[data-slot="tooltip-content"][data-state$="open"]').filter({
    hasText: /^(Stays at|Follows)/,
  })

async function centerOf(locator: Locator) {
  await locator.evaluate((element) =>
    element.scrollIntoView({ behavior: "instant", block: "center" })
  )
  const box = (await locator.boundingBox())!
  return { box, x: box.x + box.width / 2, y: box.y + box.height / 2 }
}

/** The tooltip's bottom center, where it meets the cursor when it sits above it. */
async function foot(page: Page): Promise<Point> {
  const box = (await content(page).boundingBox())!
  return { x: box.x + box.width / 2, y: box.y + box.height }
}

async function hover(page: Page, point: Point) {
  // Two moves: Radix opens on a move over the trigger, not on arrival.
  await page.mouse.move(point.x - 1, point.y)
  await page.mouse.move(point.x, point.y)
  await expect(content(page)).toBeVisible()
}

async function expectFoot(page: Page, expected: Point) {
  await expect
    .poll(async () => Math.abs((await foot(page)).x - expected.x))
    .toBeLessThanOrEqual(1)
  await expect
    .poll(async () => Math.abs((await foot(page)).y - expected.y))
    .toBeLessThanOrEqual(1)
}

test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.goto("/#tooltip")
  await expect(
    page.getByRole("heading", { level: 1, name: "Tooltip" })
  ).toBeVisible()
})

for (const [name, followsX, followsY] of [
  ["None", false, false],
  ["Both", true, true],
  ["X", true, false],
  ["Y", false, true],
] as const) {
  for (const direction of ["ltr", "rtl"] as const) {
    test(`${name} follows the cursor on its own axes only (${direction})`, async ({
      page,
    }) => {
      await page.evaluate((dir) => {
        document.documentElement.dir = dir
      }, direction)
      const trigger = page.getByRole("button", { exact: true, name })
      const { box, x, y } = await centerOf(trigger)
      const footAt = (cursor: Point) => ({
        x: followsX ? cursor.x : x,
        y: (followsY ? cursor.y : box.y) - 6,
      })

      const start = { x: x - 40, y: y + 20 }
      await hover(page, start)
      await expectFoot(page, footAt(start))

      // One long jump, so the cursor lands where the tooltip was.
      const end = { x: x + 40, y: y - 20 }
      await page.mouse.move(end.x, end.y)
      await expectFoot(page, footAt(end))
    })
  }
}

test("keyboard focus places a cursor-following tooltip at the trigger", async ({
  page,
}) => {
  const trigger = page.getByRole("button", { exact: true, name: "Both" })
  const { box, x, y } = await centerOf(trigger)

  // Leave a cursor position behind first; focus must not reuse it.
  await hover(page, { x: x + 40, y })
  await page.mouse.move(5, 5)
  await expect(content(page)).toHaveCount(0)

  await page.getByRole("button", { exact: true, name: "None" }).focus()
  await page.keyboard.press("Tab")
  await expect(trigger).toBeFocused()
  await expect(content(page)).toBeVisible()
  await expectFoot(page, { x, y: box.y - 6 })
})

test("closes as soon as the cursor leaves the trigger", async ({ page }) => {
  const trigger = page.getByRole("button", { exact: true, name: "Both" })
  const { box, x } = await centerOf(trigger)

  await hover(page, { x, y: box.y + 4 })
  // Up through the place where the tooltip is.
  await page.mouse.move(x, box.y - 8)
  await expect(content(page)).toHaveCount(0)
})

test("flips below the cursor and stays inside the screen", async ({ page }) => {
  const trigger = page.getByRole("button", { exact: true, name: "Both" })
  // Pin the trigger to the corner, where there is no room above or to the left.
  await trigger.evaluate((element) => {
    element.style.cssText = "position:fixed;inset:0 auto auto 0;z-index:9999"
  })

  const cursor = { x: 6, y: 12 }
  await hover(page, cursor)
  await expect
    .poll(async () => (await content(page).boundingBox())!.x)
    .toBeCloseTo(8, 0)
  // 6px gap plus 12px to clear the cursor's own arrow.
  expect((await content(page).boundingBox())!.y).toBeCloseTo(cursor.y + 18, 0)
})
