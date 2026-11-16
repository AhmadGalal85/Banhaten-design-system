import { expect, test } from "@playwright/test"

const title = "Team members"
const description =
  "24 people at our studio on Farid Nada Street, Banha. Invite people or change their roles here."

test("keeps terminal punctuation at the content end in an RTL Page Header", async ({
  page,
}) => {
  await page.goto("/#page-header")
  await expect(
    page.getByRole("heading", { level: 1, name: "Page Header" })
  ).toBeVisible()

  const rtlExample = page.locator("#page-header-alternative-rtl")
  const header = rtlExample.locator(".ds-page-header")
  const titleElement = header.locator(".ds-page-header__title")
  const descriptionElement = header.locator(".ds-page-header__description")

  await expect(header).toHaveAttribute("dir", "rtl")
  await expect(titleElement).toHaveText(title)
  await expect(descriptionElement).toHaveText(description)
  await expect(titleElement).toHaveAttribute("dir", "auto")
  await expect(descriptionElement).toHaveAttribute("dir", "auto")

  for (const copy of [titleElement, descriptionElement]) {
    const positions = await copy.evaluate((element) => {
      const text = element.firstChild
      if (!(text instanceof Text) || text.length === 0) {
        throw new Error("Expected a non-empty Page Header text node")
      }

      const characterCenter = (index: number) => {
        const range = document.createRange()
        range.setStart(text, index)
        range.setEnd(text, index + 1)
        const rect = range.getBoundingClientRect()
        return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }
      }

      return {
        direction: getComputedStyle(element).direction,
        parentDirection: getComputedStyle(
          element.closest(".ds-page-header") as Element
        ).direction,
        preceding: characterCenter(text.length - 2),
        terminal: characterCenter(text.length - 1),
      }
    })

    expect(positions.parentDirection).toBe("rtl")
    expect(positions.direction).toBe("ltr")
    expect(
      Math.abs(positions.preceding.y - positions.terminal.y)
    ).toBeLessThan(1)
    expect(positions.preceding.x).toBeLessThan(positions.terminal.x)
  }
})
