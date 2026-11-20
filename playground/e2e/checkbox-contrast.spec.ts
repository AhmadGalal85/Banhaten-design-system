import { expect, test, type Locator, type Page } from "@playwright/test"

const themes = ["gray", "blue", "brown", "orange", "green", "purple", "teal", "yellow", "pink", "olive"]

test("keeps every checked checkbox consumer at 3:1 in dark themes", async ({
  page,
}) => {
  await page.goto("/#checkbox")
  await expect(
    page.getByRole("heading", { level: 1, name: "Checkbox" })
  ).toBeVisible()

  const checkbox = page
    .getByRole("checkbox", { name: "Checked checkbox", exact: true })
    .first()
  const checkboxCard = page
    .locator('[data-slot="checkbox-card"][aria-checked="true"]')
    .first()

  for (const theme of themes) {
    await setDarkTheme(page, theme)
    await expectIndicatorContrast(
      checkbox,
      '[data-slot="checkbox-control"]',
      '[data-slot="checkbox-indicator"]',
      `${theme} Checkbox`
    )
    await expectIndicatorContrast(
      checkboxCard,
      '[data-slot="checkbox-control"]',
      '[data-slot="checkbox-card-indicator"] > svg',
      `${theme} CheckboxCard`
    )
  }

  await page.goto("/#select")
  await expect(
    page.getByRole("heading", { level: 1, name: "Select" })
  ).toBeVisible()
  const selectCheckbox = page
    .locator('[data-slot="select-checkbox"][data-checked="true"]')
    .first()

  for (const theme of themes) {
    await setDarkTheme(page, theme)
    await expectIndicatorContrast(
      selectCheckbox,
      '[data-slot="select-checkbox-control"]',
      "svg",
      `${theme} SelectCheckboxIndicator`
    )
  }
})

async function setDarkTheme(page: Page, theme: string) {
  await page.evaluate((nextTheme) => {
    document.documentElement.dataset.theme = nextTheme
    document.documentElement.classList.add("dark")
  }, theme)
  await page.evaluate(
    () =>
      new Promise<void>((resolve) =>
        requestAnimationFrame(() => resolve())
      )
  )
}

async function expectIndicatorContrast(
  root: Locator,
  controlSelector: string,
  indicatorSelector: string,
  label: string
) {
  await root.locator(controlSelector).evaluate(async (control) => {
    await Promise.all(
      control
        .getAnimations()
        .map((animation) => animation.finished.catch(() => undefined))
    )
  })

  const measurement = await root.evaluate(
    (element, selectors) => {
      const control = element.querySelector<HTMLElement>(
        selectors.controlSelector
      )
      const indicator = element.querySelector<HTMLElement>(
        selectors.indicatorSelector
      )
      if (!control || !indicator) {
        throw new Error(`Incomplete checkbox anatomy for ${selectors.label}`)
      }

      const background = getComputedStyle(control).backgroundColor
      const foreground = getComputedStyle(indicator).color
      const parseRgb = (value: string) =>
        (value.match(/[\d.]+/g) ?? []).slice(0, 3).map(Number)
      const luminance = (value: string) => {
        const [red, green, blue] = parseRgb(value).map((channel) => {
          const normalized = channel / 255
          return normalized <= 0.04045
            ? normalized / 12.92
            : ((normalized + 0.055) / 1.055) ** 2.4
        })
        return red * 0.2126 + green * 0.7152 + blue * 0.0722
      }
      const backgroundLuminance = luminance(background)
      const foregroundLuminance = luminance(foreground)

      return {
        background,
        foreground,
        rootState: element.getAttribute("data-state"),
        rootDisabled: element.hasAttribute("data-disabled"),
        checkboxDefault: getComputedStyle(control).getPropertyValue(
          "--bh-interactive-checkbox-default"
        ),
        disabledBackground: getComputedStyle(control).getPropertyValue(
          "--bh-bg-disabled"
        ),
        ratio:
          (Math.max(backgroundLuminance, foregroundLuminance) + 0.05) /
          (Math.min(backgroundLuminance, foregroundLuminance) + 0.05),
      }
    },
    { controlSelector, indicatorSelector, label }
  )

  expect(
    measurement.ratio,
    `${label}: ${measurement.foreground} on ${measurement.background}; state=${measurement.rootState}; disabled=${measurement.rootDisabled}; checkbox-default=${measurement.checkboxDefault}; disabled-bg=${measurement.disabledBackground}`
  ).toBeGreaterThanOrEqual(3)
}
