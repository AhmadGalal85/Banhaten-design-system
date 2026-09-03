import { expect, test } from "@playwright/test"

const name = "Maximiliano Alessandro Fernández de la Vega y Santibáñez"
const caption =
  "maximiliano.alessandro.fernandez@enterprise-procurement.example.com"

test("truncates opposing-script avatar text at its content end in RTL", async ({
  page,
}) => {
  await page.setViewportSize({ width: 760, height: 900 })
  await page.goto("/#table")
  await expect(
    page.getByRole("heading", { level: 1, name: "Table" })
  ).toBeVisible()

  const rtlExample = page.locator("#table-alternative-rtl")
  const avatarText = rtlExample.locator(".ds-table-avatar-text").first()
  const nameLabel = avatarText.locator("strong")
  const captionLabel = avatarText.locator("em")

  await expect(rtlExample.locator(".ds-table-wrap")).toHaveAttribute(
    "dir",
    "rtl"
  )
  await expect(nameLabel).toHaveText(name)
  await expect(captionLabel).toHaveText(caption)
  await expect(nameLabel).toHaveAttribute("dir", "auto")
  await expect(captionLabel).toHaveAttribute("dir", "auto")

  for (const label of [nameLabel, captionLabel]) {
    const metrics = await label.evaluate((element) => {
      const text = element.firstChild
      if (!(text instanceof Text) || text.length === 0) {
        throw new Error("Expected a non-empty avatar text node")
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
        outerDirection: getComputedStyle(
          element.closest(".ds-table-avatar-text") as Element
        ).direction,
        overflowX: style.overflowX,
        textOverflow: style.textOverflow,
        whiteSpace: style.whiteSpace,
      }
    })

    expect(metrics.outerDirection).toBe("rtl")
    expect(metrics.direction).toBe("ltr")
    expect(metrics.overflowX).toBe("hidden")
    expect(metrics.textOverflow).toBe("ellipsis")
    expect(metrics.whiteSpace).toBe("nowrap")
    expect(metrics.clipped).toBe(true)
    expect(metrics.firstCharacterVisible).toBe(true)
    expect(metrics.lastCharacterVisible).toBe(false)
  }
})
