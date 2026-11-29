import { expect, test } from "@playwright/test"

test("keeps a bare Kbd chord in physical order inside RTL copy", async ({
  page,
}) => {
  await page.goto("/#kbd")
  await expect(
    page.getByRole("heading", { level: 1, name: "Kbd" })
  ).toBeVisible()

  const rtlExample = page.locator("#kbd-alternative-rtl")
  const rtlContent = rtlExample.locator('[dir="rtl"]').first()

  await expect(rtlContent).toHaveAttribute("dir", "rtl")

  for (const textContent of ["⌘K", "⇧⌘P"]) {
    const chord = rtlContent
      .locator('[data-slot="kbd"]')
      .filter({ hasText: textContent })
    await expect(chord).toHaveAttribute("dir", "ltr")

    const positions = await chord.evaluate((element) => {
      // A labelled Kbd shows its keys in an aria-hidden span beside the hidden label.
      const visible = element.querySelector('[aria-hidden="true"]') ?? element
      const text = visible.firstChild
      if (!(text instanceof Text)) {
        throw new Error("Expected the Kbd chord to contain one text node")
      }

      const characterLeft = (index: number) => {
        const range = document.createRange()
        range.setStart(text, index)
        range.setEnd(text, index + 1)
        return range.getBoundingClientRect().left
      }

      return {
        characterLefts: Array.from(text.data, (_, index) =>
          characterLeft(index)
        ),
        direction: getComputedStyle(element).direction,
      }
    })

    expect(positions.direction).toBe("ltr")
    expect(positions.characterLefts).toEqual(
      [...positions.characterLefts].sort((left, right) => left - right)
    )
  }
})
