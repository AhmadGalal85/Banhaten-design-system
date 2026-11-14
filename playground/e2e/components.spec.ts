import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

import { expect, test } from "@playwright/test"
import AxeBuilder from "@axe-core/playwright"

const backgroundsDirectory = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../src/app/backgrounds"
)
const backgroundIds = fs
  .readdirSync(backgroundsDirectory, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .filter((id) =>
    fs.existsSync(path.join(backgroundsDirectory, id, "scenario.ts"))
  )
  .sort((left, right) => left.localeCompare(right))

test.describe("control density and golden recipes", () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
      Object.defineProperty(navigator, "platform", {
        configurable: true,
        value: "MacIntel",
      })
    })
    await page.goto("/#toolbar")
    await expect(
      page.getByRole("heading", { level: 1, name: "Toolbar" })
    ).toBeVisible()
  })

  test("keeps the full control family on the 32/36/40 contract", async ({
    page,
  }) => {
    const expectedHeights = {
      compact: 32,
      default: 36,
      comfortable: 40,
    } as const
    const selectors = {
      button: '[data-slot="button"]',
      date: "[data-date-picker-trigger]",
      input: '[data-slot="input-surface"]',
      search: '[data-slot="toolbar-search"]',
      segmented: '[data-slot="segmented-control"]',
      select: '[data-slot="select-trigger"]',
    }

    for (const [density, expectedHeight] of Object.entries(expectedHeights)) {
      const row = page.locator(`[data-control-density-row="${density}"]`)
      await expect(row).toBeVisible()

      const heights = await row.evaluate((element, controlSelectors) =>
        Object.fromEntries(
          Object.entries(controlSelectors).map(([name, selector]) => {
            const control = element.querySelector<HTMLElement>(selector)
            if (!control) throw new Error(`Missing ${name} density control`)
            return [name, control.getBoundingClientRect().height]
          })
        ), selectors)

      for (const [name, height] of Object.entries(heights)) {
        expect(
          height,
          `${density} ${name} must be ${expectedHeight}px`
        ).toBeCloseTo(expectedHeight, 1)
      }
    }
  })

  test("critical recipe controls pass the text contrast gate", async ({ page }) => {
    const results = await new AxeBuilder({ page })
      .include('[data-recipe="collection-filter-bar"]')
      .include('[data-recipe="results-toolbar"]')
      .include("#control-density-contract")
      .withRules(["color-contrast"])
      .analyze()

    expect(results.violations).toEqual([])
  })

  test("golden recipes inherit RTL and stay container-safe when narrow", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 760, height: 1000 })
    await page.goto("/?dir=rtl#toolbar")
    await expect(page.locator("html")).toHaveAttribute("dir", "rtl")

    for (const selector of [
      '[data-recipe="collection-filter-bar"]',
      '[data-recipe="results-toolbar"]',
    ]) {
      const recipe = page.locator(selector)
      await expect(recipe).toBeVisible()
      const measurement = await recipe.evaluate((element) => ({
        controlsContained: [...element.querySelectorAll<HTMLElement>("button, input")]
          .filter((control) => control.getClientRects().length > 0)
          .every((control) => {
            const root = element.getBoundingClientRect()
            const rect = control.getBoundingClientRect()
            return rect.left >= root.left - 1 && rect.right <= root.right + 1
          }),
        direction: getComputedStyle(element).direction,
        overflow: element.scrollWidth - element.clientWidth,
      }))
      expect(measurement.controlsContained).toBe(true)
      expect(measurement.direction).toBe("rtl")
      expect(measurement.overflow).toBeLessThanOrEqual(1)
    }
  })

  test("golden recipes match their reviewed visual baselines", async ({ page }) => {
    await expect(
      page.locator("#toolbar-alternative-collection-filter-bar")
    ).toHaveScreenshot("collection-filter-bar.png", {
      animations: "disabled",
      caret: "hide",
      maxDiffPixelRatio: 0.01,
    })
    await expect(
      page.locator("#toolbar-alternative-results-toolbar")
    ).toHaveScreenshot("results-toolbar.png", {
      animations: "disabled",
      caret: "hide",
      maxDiffPixelRatio: 0.01,
    })
    await expect(
      page.locator("#toolbar-alternative-control-density-contract")
    ).toHaveScreenshot("control-density-contract.png", {
      animations: "disabled",
      caret: "hide",
      maxDiffPixelRatio: 0.01,
    })
  })
})

test.describe("table", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/#table")
    await expect(page.getByRole("heading", { level: 1, name: "Table" })).toBeVisible()
  })

  test("renders ratings as readable star icons", async ({ page }) => {
    const rating = page.locator('#table-alternative-controls .ds-table-rating')
    await expect(rating).toHaveAttribute("aria-label", "4 out of 5")

    const stars = rating.locator("svg")
    await expect(stars).toHaveCount(5)
    await expect(rating.locator("svg.is-filled")).toHaveCount(4)

    const measurement = await rating.evaluate((element) => ({
      height: element.getBoundingClientRect().height,
      stars: Array.from(element.querySelectorAll("svg")).map((star) => {
        const rect = star.getBoundingClientRect()
        return { height: rect.height, width: rect.width }
      }),
      width: element.getBoundingClientRect().width,
    }))

    expect(measurement.height).toBeCloseTo(16, 1)
    expect(measurement.width).toBeCloseTo(84, 1)
    for (const star of measurement.stars) {
      expect(star.height).toBeCloseTo(16, 1)
      expect(star.width).toBeCloseTo(16, 1)
    }
  })

  test("keeps progress indicators unclipped and preserves meter tones", async ({
    page,
  }) => {
    const controls = page.locator("#table-alternative-controls")
    await expect(controls).toBeVisible()

    const meters = controls.locator('[data-slot="progress"]')
    await expect(meters).toHaveCount(2)

    const measurements = await meters.evaluateAll((elements) =>
      elements.map((element) => {
        const track = element.querySelector<HTMLElement>('[data-slot="progress-track"]')
        const fill = element.querySelector<HTMLElement>('[data-slot="progress-fill"]')
        const indicator = element.querySelector<HTMLElement>('[data-slot="progress-indicator"]')
        const value = element.querySelector<HTMLElement>('[data-slot="progress-indicator-value"]')

        if (!track || !fill || !indicator || !value) {
          throw new Error("Incomplete table progress anatomy")
        }

        return {
          fillColor: getComputedStyle(fill).backgroundColor,
          indicatorHeight: indicator.getBoundingClientRect().height,
          indicatorOverflow: getComputedStyle(indicator).overflow,
          rootHeight: element.getBoundingClientRect().height,
          size: element.getAttribute("data-size"),
          trackHeight: track.getBoundingClientRect().height,
          value: value.textContent,
        }
      })
    )

    expect(measurements.map(({ value }) => value)).toEqual(["40%", "82%"])
    expect(measurements[0].fillColor).not.toBe(measurements[1].fillColor)

    for (const measurement of measurements) {
      expect(measurement.size).toBe("lg")
      expect(measurement.trackHeight).toBeCloseTo(8, 1)
      expect(measurement.rootHeight).toBeGreaterThanOrEqual(16)
      expect(measurement.indicatorHeight).toBeGreaterThanOrEqual(16)
      expect(measurement.indicatorOverflow).toBe("visible")
    }

    const rtlMeter = page.locator('#table-alternative-rtl [data-slot="progress"]').first()
    const rtlMeasurement = await rtlMeter.evaluate((element) => {
      const track = element.querySelector<HTMLElement>('[data-slot="progress-track"]')
      const fill = element.querySelector<HTMLElement>('[data-slot="progress-fill"]')

      if (!track || !fill) throw new Error("Incomplete RTL progress anatomy")

      return {
        direction: getComputedStyle(element).direction,
        fillRight: fill.getBoundingClientRect().right,
        trackRight: track.getBoundingClientRect().right,
      }
    })

    expect(rtlMeasurement.direction).toBe("rtl")
    expect(rtlMeasurement.fillRight).toBeCloseTo(rtlMeasurement.trackRight, 1)
  })

  test("renders shared tags without styling their inner labels as nested pills", async ({
    page,
  }) => {
    const labels = page.locator("#table-alternative-labels")
    await expect(labels).toBeVisible()

    const tags = labels.locator('[data-slot="tag"]')
    await expect(tags).toHaveCount(7)

    const anatomy = await tags.evaluateAll((elements) =>
      elements.map((element) => {
        const label = element.querySelector<HTMLElement>('[data-slot="tag-label"]')
        if (!label) throw new Error("Missing shared Tag label")

        const rootStyle = getComputedStyle(element)
        const labelStyle = getComputedStyle(label)

        return {
          labelBorderWidth: labelStyle.borderWidth,
          labelMinHeight: labelStyle.minHeight,
          labelPaddingInlineEnd: labelStyle.paddingInlineEnd,
          labelPaddingInlineStart: labelStyle.paddingInlineStart,
          rootBorderWidth: rootStyle.borderWidth,
          rootHeight: element.getBoundingClientRect().height,
        }
      })
    )

    for (const item of anatomy) {
      expect(item.rootHeight).toBeCloseTo(24, 1)
      expect(item.rootBorderWidth).toBe("1px")
      expect(item.labelBorderWidth).toBe("0px")
      expect(item.labelMinHeight).toBe("auto")
      expect(item.labelPaddingInlineStart).toBe("0px")
      expect(item.labelPaddingInlineEnd).toBe("0px")
    }
  })

  test("does not reserve an empty scrollbar gutter beside the final column", async ({
    page,
  }) => {
    for (const { direction, selector } of [
      { direction: "ltr", selector: "#table-alternative-labels" },
      { direction: "rtl", selector: "#table-alternative-rtl" },
    ]) {
      const wrap = page.locator(`${selector} .ds-table-wrap`)
      await expect(wrap).toBeVisible()

      const measurement = await wrap.evaluate((element) => {
        const style = getComputedStyle(element)
        const borderWidth =
          Number.parseFloat(style.borderLeftWidth) +
          Number.parseFloat(style.borderRightWidth)

        return {
          direction: style.direction,
          reservedGutter: element.offsetWidth - element.clientWidth - borderWidth,
          scrollbarGutter: style.scrollbarGutter,
        }
      })

      expect(measurement.direction).toBe(direction)
      expect(measurement.scrollbarGutter).toBe("auto")
      expect(measurement.reservedGutter).toBeLessThanOrEqual(1)
    }
  })
})

test.describe("alert", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/#alert")
    await expect(page.getByRole("heading", { level: 1, name: "Alert" })).toBeVisible()
  })

  test("keeps expanded spacing invariant as copy wraps", async ({ page }) => {
    const measure = (caseId: string) =>
      page
        .locator(`[data-alert-spacing-case="${caseId}"]`)
        .evaluate((element) => {
          const icon = element.querySelector<HTMLElement>('[data-slot="alert-icon"]')
          const title = element.querySelector<HTMLElement>('[data-slot="alert-title"]')
          const description = element.querySelector<HTMLElement>(
            '[data-slot="alert-description"]'
          )
          const actions = element.querySelector<HTMLElement>(
            '[data-slot="alert-actions"]'
          )

          if (!icon || !title || !description || !actions) {
            throw new Error("Expanded alert anatomy is incomplete")
          }

          const rootRect = element.getBoundingClientRect()
          const iconRect = icon.getBoundingClientRect()
          const titleRect = title.getBoundingClientRect()
          const descriptionRect = description.getBoundingClientRect()
          const actionsRect = actions.getBoundingClientRect()
          const titleLineHeight = Number.parseFloat(
            getComputedStyle(title).lineHeight
          )

          return {
            actionsToBottom: rootRect.bottom - actionsRect.bottom,
            height: rootRect.height,
            messageToActions: actionsRect.top - descriptionRect.bottom,
            scrollOverflow: element.scrollHeight - element.clientHeight,
            titleIconTop: titleRect.top - iconRect.top,
            titleLines: titleRect.height / titleLineHeight,
            width: rootRect.width,
          }
        })

    const [singleLine, twoLine, multilineTitle, rtl] = await Promise.all([
      measure("single-line-message"),
      measure("two-line-message"),
      measure("multiline-title"),
      measure("rtl-message"),
    ])

    for (const result of [singleLine, twoLine, multilineTitle, rtl]) {
      expect(result.titleIconTop).toBeCloseTo(0, 1)
      expect(result.messageToActions).toBeCloseTo(12, 1)
      expect(result.actionsToBottom).toBeCloseTo(20, 1)
      expect(result.scrollOverflow).toBe(0)
    }

    expect(twoLine.height).toBeGreaterThan(singleLine.height)
    expect(multilineTitle.height).toBeGreaterThan(singleLine.height)
    expect(multilineTitle.titleLines).toBeGreaterThan(1)
    expect(multilineTitle.width).toBeCloseTo(singleLine.width, 1)
  })
})

test.describe("popover", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/#popover")
    await expect(page.getByRole("heading", { level: 1, name: "Popover" })).toBeVisible()
  })

  test("owns dismissal, focus return, and portalled RTL", async ({ page }) => {
    const trigger = page
      .locator("#popover-base-card")
      .getByRole("button", { name: "Open popover" })

    await trigger.click()
    await expect(page.getByRole("dialog")).toBeVisible()
    await page.keyboard.press("Escape")
    await expect(page.getByRole("dialog")).toBeHidden()
    await expect(trigger).toBeFocused()

    const rtlTrigger = page
      .locator("#popover-alternative-rtl")
      .getByRole("button", { name: "افتح المنبثق" })
    await rtlTrigger.click()
    await expect(page.getByRole("dialog")).toHaveAttribute("dir", "rtl")
  })

  test("preview matches the reviewed visual baseline", async ({ page }) => {
    // The reviewed surface is the shell's Base card, which is now the canonical
    // popover preview; the registry block keeps only the variants grid.
    const preview = page.locator("#popover-base-card").first()

    await expect(preview).toBeVisible()
    await expect(preview).toHaveScreenshot("popover-preview.png", {
      animations: "disabled",
      caret: "hide",
      maxDiffPixelRatio: 0.01,
    })
  })

  test("has no serious or critical accessibility violations", async ({ page }) => {
    const results = await new AxeBuilder({ page })
      .include('[data-registry-component-docs="popover"]')
      .analyze()
    const blockingViolations = results.violations.filter(
      (violation) =>
        violation.impact === "serious" || violation.impact === "critical"
    )

    expect(blockingViolations).toEqual([])
  })
})

test.describe("documentation shell", () => {
  test("keeps section anchors on the owning page without horizontal overflow", async ({
    page,
  }) => {
    await page.goto("/#input")
    await page.locator('a[href="#input-alternatives"]').first().click()

    await expect(page).toHaveURL(/#input-alternatives$/)
    await expect(
      page.getByRole("heading", { level: 1, name: "Input" })
    ).toBeVisible()
    await expect(page.locator("#input-alternatives")).toBeVisible()

    const overflow = await page.locator("#input-alternatives").evaluate(
      (element) => element.scrollWidth - element.clientWidth
    )
    expect(overflow).toBeLessThanOrEqual(1)
  })

  test("searches navigation and traps focus in Customize", async ({ page }) => {
    await page.goto("/#overview")
    const search = page.getByRole("searchbox", { name: "Search documentation" })
    await search.fill("color contrast")
    await expect(page.getByRole("link", { name: "Color Contrast", exact: true })).toBeVisible()
    await expect(page.getByRole("link", { name: "Button", exact: true })).toBeHidden()

    const trigger = page.getByRole("button", { name: "Customize settings" })
    await trigger.click()
    const dialog = page.getByRole("dialog", { name: "Customize" })
    await expect(dialog).toBeVisible()
    await expect(dialog.getByRole("button").first()).toBeFocused()
    await page.keyboard.press("Escape")
    await expect(dialog).toBeHidden()
    await expect(trigger).toBeFocused()
  })

  test("previews display settings on hover and commits them only on click", async ({ page }) => {
    await page.goto("/#background-delivery-tracking")
    await page.getByRole("button", { name: "Customize settings" }).click()

    const dialog = page.getByRole("dialog", { name: "Customize" })
    const dialogHeading = dialog.getByRole("heading", { name: "Customize" })
    const blueTheme = dialog.getByRole("button", { name: "Blue" })
    const greenTheme = dialog.getByRole("button", { name: "Green" })
    const purpleTheme = dialog.getByRole("button", { name: "Purple" })
    const lightMode = dialog.getByRole("button", { name: "Light", exact: true })
    const darkMode = dialog.getByRole("button", { name: "Dark", exact: true })
    const roundedRadius = dialog.getByRole("button", {
      name: "Rounded",
      exact: true,
    })
    const getSelectedModeBackground = () =>
      lightMode.evaluate((element) => getComputedStyle(element).backgroundColor)

    await expect(page.locator("html")).toHaveAttribute("data-theme", "gray")
    const initialModeBackground = await getSelectedModeBackground()

    await greenTheme.hover()
    await expect(page.locator("html")).toHaveAttribute("data-theme", "green")
    await expect(greenTheme).toHaveAttribute("data-previewing", "true")
    await expect(
      dialog.getByText("Previewing Green · move away to restore", { exact: true })
    ).toBeVisible()
    await expect.poll(getSelectedModeBackground).not.toBe(initialModeBackground)

    const greenBox = await greenTheme.boundingBox()
    const purpleBox = await purpleTheme.boundingBox()
    expect(greenBox).not.toBeNull()
    expect(purpleBox).not.toBeNull()
    if (greenBox && purpleBox) {
      await page.mouse.move(
        (greenBox.x + greenBox.width + purpleBox.x) / 2,
        greenBox.y + greenBox.height / 2
      )
    }
    await expect(page.locator("html")).toHaveAttribute("data-theme", "green")

    await purpleTheme.hover()
    await expect(page.locator("html")).toHaveAttribute("data-theme", "purple")
    await expect(
      dialog.getByText("Previewing Purple · move away to restore", { exact: true })
    ).toBeVisible()
    await dialogHeading.hover()
    await expect(page.locator("html")).toHaveAttribute("data-theme", "gray")
    await expect.poll(getSelectedModeBackground).toBe(initialModeBackground)

    await blueTheme.hover()
    await expect(page.locator("html")).toHaveAttribute("data-theme", "blue")
    await dialogHeading.hover()
    await expect(page.locator("html")).toHaveAttribute("data-theme", "gray")

    await blueTheme.click()
    await expect(page.locator("html")).toHaveAttribute("data-theme", "blue")
    await greenTheme.hover()
    await expect(page.locator("html")).toHaveAttribute("data-theme", "green")
    await dialogHeading.hover()
    await expect(page.locator("html")).toHaveAttribute("data-theme", "blue")

    await darkMode.hover()
    await expect(page.locator("html")).toHaveClass(/\bdark\b/)
    await dialogHeading.hover()
    await expect(page.locator("html")).not.toHaveClass(/\bdark\b/)

    await roundedRadius.hover()
    await expect(page.locator("html")).toHaveAttribute("data-radius", "rounded")
    await dialogHeading.hover()
    await expect(page.locator("html")).toHaveAttribute("data-radius", "default")

    await dialog.getByRole("combobox", { name: "English font" }).click()
    const geistSans = page.getByRole("option", {
      name: "Aa Geist Sans",
      exact: true,
    })
    const inter = page.getByRole("option", {
      name: "Aa Inter Default",
      exact: true,
    })
    await geistSans.hover()
    await expect(page.locator("html")).toHaveAttribute(
      "data-english-font",
      "geist-sans"
    )
    await inter.hover()
    await expect(page.locator("html")).toHaveAttribute(
      "data-english-font",
      "inter"
    )
    await geistSans.click()
    await expect(page.locator("html")).toHaveAttribute(
      "data-english-font",
      "geist-sans"
    )
  })

  test("preview/code tabs expose a complete keyboard tab contract", async ({ page }) => {
    await page.goto("/#item")
    // The canonical preview now lives in the page shell's Base section.
    const docs = page.locator("#item-base")
    const previewTab = docs.getByRole("tab", { name: "Preview" }).first()
    const codeTab = docs.getByRole("tab", { name: "Code" }).first()
    const panelId = await previewTab.getAttribute("aria-controls")

    expect(panelId).toBeTruthy()
    await expect(page.locator(`[id="${panelId}"]`)).toHaveAttribute(
      "aria-labelledby",
      await previewTab.getAttribute("id") || ""
    )
    await previewTab.focus()
    await page.keyboard.press("End")
    await expect(codeTab).toBeFocused()
    await expect(codeTab).toHaveAttribute("aria-selected", "true")
  })

  test("overview has no blocking non-contrast accessibility violations", async ({ page }) => {
    await page.goto("/#overview")
    const results = await new AxeBuilder({ page })
      .include("main")
      .disableRules(["color-contrast"])
      .analyze()
    expect(
      results.violations.filter(
        (violation) => violation.impact === "serious" || violation.impact === "critical"
      )
    ).toEqual([])
  })
})

test.describe("mobile documentation shell", () => {
  test("keeps the large navigation collapsed and searchable", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto("/#overview")
    const menu = page.locator("summary").first()
    await expect(menu).toBeVisible()
    await page.getByRole("searchbox", { name: "Search documentation" }).fill("pagination")
    await menu.click()
    await expect(page.getByRole("link", { name: "Pagination", exact: true })).toBeVisible()
  })
})

test.describe("token and contrast documentation", () => {
  test("filters and copies canonical token usage", async ({ page, context, browserName }) => {
    if (browserName === "chromium") {
      await context.grantPermissions(["clipboard-read", "clipboard-write"])
    }
    await page.goto("/#colors")
    const search = page.getByRole("searchbox", { name: "Search tokens" })
    await search.fill("--bh-bg-default")
    await expect(page.getByText(/of .* tokens/).first()).toBeVisible()

    const copy = page.getByRole("button", { name: "Copy var(--bh-bg-default)" }).first()
    await copy.click()
    await expect(copy).toHaveText("Copied")
    if (browserName === "chromium") {
      expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
        "var(--bh-bg-default)"
      )
    }
  })

  test("reports the full clean contrast audit and supports pass/fail filtering", async ({ page }) => {
    await page.goto("/#color-contrast")
    await expect(page.getByText("938", { exact: true })).toHaveCount(2)
    await expect(page.getByText("0", { exact: true })).toBeVisible()
    await page.getByLabel("Status").selectOption("pass")
    await expect(page.getByText(/Showing 938 of 938/)).toBeVisible()
    await page.getByRole("searchbox", { name: "Search", exact: true }).fill("focus")
    await expect(page.getByText(/Showing .* of 938/)).toBeVisible()
  })

  test("keeps semantic tokens live across theme overrides", async ({ page }) => {
    await page.goto("/#button")
    const before = await page.evaluate(() =>
      getComputedStyle(document.documentElement)
        .getPropertyValue("--bh-content-brand-default")
        .trim()
    )
    await page.getByRole("button", { name: "Customize settings" }).click()
    await page.getByRole("group", { name: "Brand theme" }).getByRole("button", { name: "Blue" }).click()
    await expect(page.locator("html")).toHaveAttribute("data-theme", "blue")
    const after = await page.evaluate(() =>
      getComputedStyle(document.documentElement)
        .getPropertyValue("--bh-content-brand-default")
        .trim()
    )
    expect(after).not.toBe(before)
  })
})

test.describe("adaptive system modes", () => {
  test("honors reduced motion and forced colors", async ({ page, browserName }) => {
    await page.emulateMedia({ reducedMotion: "reduce" })
    await page.goto("/#spinner")
    expect(await page.evaluate(() => matchMedia("(prefers-reduced-motion: reduce)").matches)).toBe(true)
    const animationDuration = await page
      .locator('[data-slot="spinner-arc"]')
      .first()
      .evaluate((element) => getComputedStyle(element).animationDuration)
    expect(["0s", "0.001s", "0.01ms", "1e-05s", "0.00001s"]).toContain(animationDuration)

    if (browserName === "chromium") {
      await page.emulateMedia({ forcedColors: "active" })
      expect(await page.evaluate(() => matchMedia("(forced-colors: active)").matches)).toBe(true)
    }
  })
})

test.describe("table variations background", () => {
  test("catalogs every table item across focused LTR and RTL examples", async ({
    page,
  }) => {
    await page.goto("/#background-table-variations")
    await expect(page.getByRole("link", { name: "37. Tables" })).toBeVisible()

    const frame = page.locator(
      '#background-table-variations [data-background-implementation-ready="true"]'
    )
    await expect(frame).toBeVisible()

    const groups = frame.locator("[data-table-variation-group]")
    await expect(groups).toHaveCount(6)
    await expect(frame.getByRole("table")).toHaveCount(7)

    const surfaceShadows = await groups.first().evaluate((card) => {
      const body = card.querySelector<HTMLElement>(".table-variations-card__body")
      const table = card.querySelector<HTMLElement>(".ds-table-wrap")
      if (!body || !table) throw new Error("Incomplete table variation card")

      const resolveShadow = (token: string) => {
        const probe = document.createElement("div")
        probe.style.boxShadow = `var(${token})`
        card.append(probe)
        const value = getComputedStyle(probe).boxShadow
        probe.remove()
        return value
      }

      return {
        body: getComputedStyle(body).boxShadow,
        card: getComputedStyle(card).boxShadow,
        componentDefault: resolveShadow("--elevation-component-default"),
        small: resolveShadow("--elevation-02"),
        table: getComputedStyle(table).boxShadow,
      }
    })

    expect(surfaceShadows.card).toBe(surfaceShadows.small)
    expect(surfaceShadows.card).not.toBe(surfaceShadows.componentDefault)
    expect(surfaceShadows.body).toBe("none")
    expect(surfaceShadows.table).toBe("none")

    const renderedItemTypes = await groups.evaluateAll((elements) =>
      Array.from(
        new Set(
          elements.flatMap((element) =>
            (element.getAttribute("data-cell-types") || "")
              .split(/\s+/)
              .filter(Boolean)
          )
        )
      ).sort()
    )
    expect(renderedItemTypes).toEqual(
      [
        "action",
        "actionGroup",
        "avatarStack",
        "avatarText",
        "badges",
        "brandLogoText",
        "checkbox",
        "file",
        "image",
        "onlyAvatar",
        "payment",
        "progress",
        "rating",
        "tags",
        "text",
        "toggle",
      ].sort()
    )

    await expect(frame.getByRole("progressbar")).toHaveCount(2)
    await expect(frame.getByRole("switch")).toHaveCount(3)
    await expect(frame.getByText("40%", { exact: true })).toBeVisible()
    await expect(frame.getByText("82%", { exact: true })).toBeVisible()

    const assertNoClipping = async () => {
      const clipped = await frame
        .locator(".table-variations-card, .table-variations-card td")
        .evaluateAll((elements) =>
          elements
            .filter(
              (element) =>
                element.scrollWidth > element.clientWidth + 1 ||
                element.scrollHeight > element.clientHeight + 1
            )
            .map((element) => (element.textContent || "").trim().replace(/\s+/g, " "))
        )
      expect(clipped).toEqual([])
    }

    const assertTablesMeetTheirInlineEnd = async () => {
      const measurements = await frame.locator(".ds-table-wrap").evaluateAll((elements) =>
        elements.map((element) => {
          const table = element.querySelector<HTMLElement>(".ds-table")
          if (!table) throw new Error("Missing table inside its scroll wrapper")

          const wrapRect = element.getBoundingClientRect()
          const tableRect = table.getBoundingClientRect()
          const style = getComputedStyle(element)
          const borderLeft = Number.parseFloat(style.borderLeftWidth)
          const borderRight = Number.parseFloat(style.borderRightWidth)
          const edgeGap = style.direction === "rtl"
            ? Math.abs(tableRect.left - wrapRect.left - borderLeft)
            : Math.abs(wrapRect.right - borderRight - tableRect.right)

          return {
            edgeGap,
            scrollbarGutter: style.scrollbarGutter,
          }
        })
      )

      expect(measurements).toHaveLength(7)
      for (const measurement of measurements) {
        expect(measurement.scrollbarGutter).toBe("auto")
        expect(measurement.edgeGap).toBeLessThanOrEqual(1)
      }
    }

    const assertSelectionControlsShareColumnCenter = async () => {
      const offsets = await frame
        .locator(
          '[data-table-variation-group="identity"] .ds-table__cell--selection [data-slot="checkbox-control"]'
        )
        .evaluateAll((elements) =>
          elements.map((element) => {
            const cell = element.closest<HTMLElement>(".ds-table__cell--selection")
            if (!cell) throw new Error("Selection checkbox is missing its table cell")

            // Table item 1.2: the visible checkbox sits 12px from the table edge and
            // nothing pads it toward the next column, mirrored in RTL.
            const cellRect = cell.getBoundingClientRect()
            const boxRect = element.getBoundingClientRect()
            const rtl = getComputedStyle(cell).direction === "rtl"
            const fromEdge = rtl ? cellRect.right - boxRect.right : boxRect.left - cellRect.left
            return Math.abs(fromEdge - 12)
          })
        )

      expect(offsets).toHaveLength(5)
      for (const offset of offsets) expect(offset).toBeLessThanOrEqual(0.5)
    }

    await assertNoClipping()
    await assertTablesMeetTheirInlineEnd()
    await assertSelectionControlsShareColumnCenter()

    await page.getByRole("button", { name: "RTL", exact: true }).click()
    const rtlFrame = page.locator(
      '#background-table-variations [data-background-direction="rtl"][data-background-implementation-ready="true"]'
    )
    await expect(rtlFrame.getByRole("heading", { level: 1, name: "تنويعات الجداول" })).toBeVisible()
    await expect(rtlFrame.locator(".ds-table-wrap[dir=rtl]")).toHaveCount(7)
    await assertNoClipping()
    await assertTablesMeetTheirInlineEnd()
    await assertSelectionControlsShareColumnCenter()

    await page.getByRole("button", { name: "Original", exact: true }).click()
    await expect(page.getByAltText("Tables original reference")).toBeVisible()

    await page.getByRole("button", { name: "Missing", exact: true }).click()
    await expect(
      page.locator(
        '#background-table-variations [data-background-inspection="true"]'
      )
    ).toBeVisible()

    await page.getByRole("button", { name: "Split", exact: true }).click()
    await expect(page.locator('[data-split-position="50"]')).toBeVisible()
  })
})

test.describe("background visual audit", () => {
  for (const backgroundId of backgroundIds) {
    test(`renders ${backgroundId} without runtime errors`, async ({ page }) => {
      const consoleErrors: string[] = []
      const pageErrors: string[] = []
      page.on("console", (message) => {
        if (message.type() === "error") consoleErrors.push(message.text())
      })
      page.on("pageerror", (error) => pageErrors.push(error.message))

      await page.goto(`/#background-${backgroundId}`)
      await expect(
        page.locator(
          `#background-${backgroundId} [data-background-direction="ltr"][data-background-implementation-ready="true"]`
        )
      ).toBeVisible()

      await page.evaluate(
        () =>
          new Promise<void>((resolve) =>
            requestAnimationFrame(() => requestAnimationFrame(() => resolve()))
          )
      )

      expect(pageErrors).toEqual([])
      expect(consoleErrors).toEqual([])
    })
  }

  test("split comparison matches the reviewed visual baseline", async ({ page }) => {
    await page.goto("/#background-login-card")
    await page.getByRole("button", { name: "Split" }).click()

    const comparison = page.locator('[data-split-position="50"]')
    await expect(comparison).toBeVisible()
    await expect(comparison).toHaveScreenshot("login-card-split.png", {
      animations: "disabled",
      caret: "hide",
      maxDiffPixelRatio: 0.01,
    })
  })
})
