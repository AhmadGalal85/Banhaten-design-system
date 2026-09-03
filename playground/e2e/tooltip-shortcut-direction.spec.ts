import { expect, test } from "@playwright/test"

test("keeps a tooltip shortcut in physical order inside RTL content", async ({
  page,
}) => {
  await page.goto("/#tooltip")
  await expect(
    page.getByRole("heading", { level: 1, name: "Tooltip" })
  ).toBeVisible()

  const content = page.locator(
    '[data-bidi-probe="tooltip-shortcut-rtl"]'
  )
  const shortcut = content.locator(
    ':scope > [data-slot="tooltip-shortcut"]'
  )

  await expect(content).toHaveAttribute("dir", "rtl")
  await expect(shortcut).toHaveAttribute("dir", "ltr")
  await expect(shortcut).toHaveText("⌘B")

  const positions = await shortcut.evaluate((element) => {
    const text = element.firstChild
    if (!(text instanceof Text)) {
      throw new Error("Expected the tooltip shortcut to contain one text node")
    }

    const characterCenter = (index: number) => {
      const range = document.createRange()
      range.setStart(text, index)
      range.setEnd(text, index + 1)
      const rect = range.getBoundingClientRect()
      return rect.left + rect.width / 2
    }

    return {
      contentDirection: getComputedStyle(
        element.closest('[data-slot="tooltip-content"]') as Element
      ).direction,
      key: characterCenter(1),
      modifier: characterCenter(0),
      shortcutDirection: getComputedStyle(element).direction,
    }
  })

  expect(positions.contentDirection).toBe("rtl")
  expect(positions.shortcutDirection).toBe("ltr")
  expect(positions.modifier).toBeLessThan(positions.key)
})
