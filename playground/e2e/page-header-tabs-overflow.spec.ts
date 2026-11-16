import { expect, test, type Locator } from "@playwright/test"

type OverflowFixture = {
  direction: "ltr" | "rtl"
  id: "full-ltr" | "full-rtl" | "hug-ltr"
  name: string
  widthClass: "ds-tabs--full" | "ds-tabs--hug"
}

const fixtures: OverflowFixture[] = [
  {
    direction: "ltr",
    id: "full-ltr",
    name: "Shipment status",
    widthClass: "ds-tabs--full",
  },
  {
    direction: "ltr",
    id: "hug-ltr",
    name: "Shipment status content width",
    widthClass: "ds-tabs--hug",
  },
  {
    direction: "rtl",
    id: "full-rtl",
    name: "حالات الشحنات",
    widthClass: "ds-tabs--full",
  },
]

test("keeps unequal Page Header tabs separate and locally scrollable", async ({
  page,
}) => {
  await page.goto("/#page-header")
  await expect(
    page.getByRole("heading", { level: 1, name: "Page Header" })
  ).toBeVisible()

  const baseTablist = page
    .locator("#page-header-base")
    .getByRole("tablist", { name: "Page sections" })
  const baseWidths = await baseTablist.getByRole("tab").evaluateAll((tabs) =>
    tabs.map((tab) => tab.getBoundingClientRect().width)
  )
  expect(Math.max(...baseWidths) - Math.min(...baseWidths)).toBeLessThanOrEqual(1)

  const alternative = page.locator("#page-header-alternative-tab-overflow")
  await expect(alternative).toBeVisible()

  for (const fixture of fixtures) {
    const wrapper = alternative.locator(
      `[data-page-header-tab-overflow="${fixture.id}"]`
    )
    const tablist = wrapper.getByRole("tablist", { name: fixture.name })

    await expect(wrapper).toBeVisible()
    await expect(tablist).toHaveClass(new RegExp(`\\b${fixture.widthClass}\\b`))
    await expect(tablist.getByRole("tab")).toHaveCount(6)

    const geometry = await measureTabGeometry(tablist)

    expect(geometry.direction).toBe(fixture.direction)
    expect(geometry.labelLeaks).toEqual([])
    expect(geometry.overlapPairs).toEqual([])
    expect(geometry.overflowX).toBe("auto")
    expect(geometry.scrollWidth).toBeGreaterThan(geometry.clientWidth + 1)

    const boundary = await wrapper.locator(".ds-page-header").evaluate((element) => ({
      clientWidth: element.clientWidth,
      scrollWidth: element.scrollWidth,
    }))
    expect(boundary.scrollWidth).toBe(boundary.clientWidth)

    const scroll = await scrollToTerminalTab(tablist)

    expect(scroll.distance).toBeGreaterThan(1)
    expect(Math.abs(scroll.after - scroll.before)).toBeGreaterThan(1)
    expect(scroll.terminalVisible).toBe(true)
  }
})

async function measureTabGeometry(tablist: Locator) {
  return tablist.evaluate((element) => {
    const epsilon = 1
    const entries = [...element.querySelectorAll<HTMLElement>(
      '[data-slot="tabs-trigger"]'
    )].map((trigger, index) => {
      const label = trigger.querySelector<HTMLElement>(".ds-tabs__label")
      if (!label) throw new Error(`Missing label for tab ${index}`)

      const triggerRect = trigger.getBoundingClientRect()
      const labelRect = label.getBoundingClientRect()

      return {
        index,
        label: label.textContent?.trim() ?? `tab ${index}`,
        labelRect: {
          bottom: labelRect.bottom,
          left: labelRect.left,
          right: labelRect.right,
          top: labelRect.top,
        },
        triggerRect: {
          left: triggerRect.left,
          right: triggerRect.right,
        },
      }
    })

    const labelLeaks = entries
      .filter(
        ({ labelRect, triggerRect }) =>
          labelRect.left < triggerRect.left - epsilon ||
          labelRect.right > triggerRect.right + epsilon
      )
      .map(({ label }) => label)

    const overlapPairs: string[] = []
    for (let leftIndex = 0; leftIndex < entries.length; leftIndex += 1) {
      for (
        let rightIndex = leftIndex + 1;
        rightIndex < entries.length;
        rightIndex += 1
      ) {
        const left = entries[leftIndex]!
        const right = entries[rightIndex]!
        const inlineOverlap =
          Math.min(left.labelRect.right, right.labelRect.right) -
          Math.max(left.labelRect.left, right.labelRect.left)
        const blockOverlap =
          Math.min(left.labelRect.bottom, right.labelRect.bottom) -
          Math.max(left.labelRect.top, right.labelRect.top)

        if (inlineOverlap > epsilon && blockOverlap > epsilon) {
          overlapPairs.push(`${left.label} / ${right.label}`)
        }
      }
    }

    const style = getComputedStyle(element)
    return {
      clientWidth: element.clientWidth,
      direction: style.direction,
      labelLeaks,
      overflowX: style.overflowX,
      overlapPairs,
      scrollWidth: element.scrollWidth,
    }
  })
}

async function scrollToTerminalTab(tablist: Locator) {
  return tablist.evaluate(async (element) => {
    const distance = element.scrollWidth - element.clientWidth
    const before = element.scrollLeft

    element.scrollLeft += distance
    await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()))

    if (Math.abs(element.scrollLeft - before) <= 1) {
      element.scrollLeft -= distance
      await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()))
    }

    const terminal = element.querySelector<HTMLElement>(
      '[data-slot="tabs-trigger"]:last-of-type'
    )
    if (!terminal) throw new Error("Missing terminal Page Header tab")

    const viewport = element.getBoundingClientRect()
    const terminalRect = terminal.getBoundingClientRect()

    return {
      after: element.scrollLeft,
      before,
      distance,
      terminalVisible:
        terminalRect.left >= viewport.left - 1 &&
        terminalRect.right <= viewport.right + 1,
    }
  })
}
