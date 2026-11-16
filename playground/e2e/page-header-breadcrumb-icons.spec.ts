import { expect, test } from "@playwright/test"

type IconSlotMeasurement = {
  childCount: number
  display: string
  empty: boolean
  height: number
  reservedInlineSpace: number
  width: number
}

test("keeps Breadcrumbs empty-icon guards active inside Page Header", async ({
  page,
}) => {
  await page.goto("/#page-header")
  await expect(
    page.getByRole("heading", { level: 1, name: "Page Header" })
  ).toBeVisible()

  for (const fixture of [
    { direction: "ltr", selector: "#page-header-base" },
    { direction: "rtl", selector: "#page-header-alternative-rtl" },
  ]) {
    const breadcrumb = page.locator(
      `${fixture.selector} .ds-page-header__breadcrumbs`
    )
    const headerSlots = breadcrumb.locator(".ds-breadcrumbs__icon")

    await expect(breadcrumb).toHaveCSS("direction", fixture.direction)
    await expect(headerSlots).toHaveCount(3)

    const headerMeasurements = await measureIconSlots(headerSlots)
    for (const slot of headerMeasurements) {
      expect(slot.childCount).toBe(0)
      expect(slot.display).toBe("none")
      expect(slot.empty).toBe(true)
      expect(slot.height).toBe(0)
      expect(slot.reservedInlineSpace).toBeCloseTo(0, 1)
      expect(slot.width).toBe(0)
    }
  }

  await page.goto("/#breadcrumbs")
  await expect(
    page.getByRole("heading", { level: 1, name: "Breadcrumbs" })
  ).toBeVisible()

  const canonicalSlots = page
    .locator("#breadcrumbs-base .ds-breadcrumbs")
    .locator(".ds-breadcrumbs__icon")

  await expect(canonicalSlots).toHaveCount(4)

  const canonicalMeasurements = await measureIconSlots(canonicalSlots)
  for (const slot of canonicalMeasurements.slice(0, 2)) {
    expect(slot.childCount).toBe(1)
    expect(slot.display).toBe("grid")
    expect(slot.empty).toBe(false)
    expect(slot.height).toBe(20)
    expect(slot.reservedInlineSpace).toBeCloseTo(24, 1)
    expect(slot.width).toBe(20)
  }

  for (const slot of canonicalMeasurements.slice(2)) {
    expect(slot.childCount).toBe(0)
    expect(slot.display).toBe("none")
    expect(slot.empty).toBe(true)
    expect(slot.height).toBe(0)
    expect(slot.reservedInlineSpace).toBeCloseTo(0, 1)
    expect(slot.width).toBe(0)
  }
})

async function measureIconSlots(locator: import("@playwright/test").Locator) {
  return locator.evaluateAll<IconSlotMeasurement[]>((slots) =>
    slots.map((slot) => {
      const rect = slot.getBoundingClientRect()
      const content = slot.parentElement
      const label = slot.nextElementSibling

      if (!content || !label) {
        throw new Error("Incomplete breadcrumb item content")
      }

      const contentRect = content.getBoundingClientRect()
      const contentStyle = getComputedStyle(content)
      // Links carry inline padding (cancelled by a negative margin) so their
      // focus ring has room; it isn't space reserved for the icon.
      const contentPadding =
        parseFloat(contentStyle.paddingInlineStart) +
        parseFloat(contentStyle.paddingInlineEnd)
      const labelRect = label.getBoundingClientRect()
      return {
        childCount: slot.childNodes.length,
        display: getComputedStyle(slot).display,
        empty: slot.matches(":empty"),
        height: rect.height,
        reservedInlineSpace:
          contentRect.width - contentPadding - labelRect.width,
        width: rect.width,
      }
    })
  )
}
