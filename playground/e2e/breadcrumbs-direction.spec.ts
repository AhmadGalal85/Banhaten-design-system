import { expect, test } from "@playwright/test"

const longLatinLabel =
  "Maximiliano Alessandro Fernández de la Vega y Santibáñez"

test("truncates an opposing-script crumb at its content end in RTL", async ({
  page,
}) => {
  await page.goto("/#breadcrumbs")
  await expect(
    page.getByRole("heading", { level: 1, name: "Breadcrumbs" })
  ).toBeVisible()

  const rtlExample = page.locator("#breadcrumbs-alternative-rtl")
  const breadcrumb = rtlExample.locator(".ds-breadcrumbs").first()
  const label = breadcrumb
    .locator(".ds-breadcrumbs__label")
    .filter({ hasText: longLatinLabel })

  await expect(breadcrumb).toHaveAttribute("dir", "rtl")
  await expect(label).toHaveText(longLatinLabel)
  await expect(label).toHaveAttribute("dir", "auto")

  const metrics = await label.evaluate((element) => {
    const text = element.firstChild
    if (!(text instanceof Text) || text.length === 0) {
      throw new Error("Expected a non-empty breadcrumb label text node")
    }

    const characterIsVisible = (index: number) => {
      const range = document.createRange()
      range.setStart(text, index)
      range.setEnd(text, index + 1)
      const rect = range.getBoundingClientRect()
      const box = element.getBoundingClientRect()
      return (
        rect.width > 0.5 &&
        rect.right > box.left + 0.5 &&
        rect.left < box.right - 0.5
      )
    }

    const style = getComputedStyle(element)

    return {
      clipped: element.scrollWidth > element.clientWidth,
      direction: style.direction,
      firstCharacterVisible: characterIsVisible(0),
      lastCharacterVisible: characterIsVisible(text.length - 1),
      overflowX: style.overflowX,
      parentDirection: getComputedStyle(
        element.closest(".ds-breadcrumbs") as Element
      ).direction,
      textOverflow: style.textOverflow,
      whiteSpace: style.whiteSpace,
    }
  })

  expect(metrics.parentDirection).toBe("rtl")
  expect(metrics.direction).toBe("ltr")
  expect(metrics.overflowX).toBe("hidden")
  expect(metrics.textOverflow).toBe("ellipsis")
  expect(metrics.whiteSpace).toBe("nowrap")
  expect(metrics.clipped).toBe(true)
  expect(metrics.firstCharacterVisible).toBe(true)
  expect(metrics.lastCharacterVisible).toBe(false)
})
