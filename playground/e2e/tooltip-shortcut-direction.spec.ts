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
    const keys = element.querySelectorAll(
      '[data-slot="shortcut-keys"] > :not(.sr-only)'
    )
    if (keys.length !== 2) {
      throw new Error("Expected the tooltip shortcut to show two keys")
    }

    const keyCenter = (index: number) => {
      const rect = keys[index].getBoundingClientRect()
      return rect.left + rect.width / 2
    }

    return {
      contentDirection: getComputedStyle(
        element.closest('[data-slot="tooltip-content"]') as Element
      ).direction,
      key: keyCenter(1),
      modifier: keyCenter(0),
      shortcutDirection: getComputedStyle(element).direction,
    }
  })

  expect(positions.contentDirection).toBe("rtl")
  expect(positions.shortcutDirection).toBe("ltr")
  expect(positions.modifier).toBeLessThan(positions.key)
})
