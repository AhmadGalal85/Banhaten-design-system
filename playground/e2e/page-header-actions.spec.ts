import { expect, test } from "@playwright/test"

test("renders Page Header actions with one canonical secondary Button edge", async ({
  browserName,
  page,
}) => {
  await page.goto("/#page-header")
  await expect(
    page.getByRole("heading", { level: 1, name: "Page Header" })
  ).toBeVisible()

  const alternative = page.locator("#page-header-alternative-actions")
  const link = alternative.getByRole("link", { name: "Export" })
  const button = alternative.getByRole("button", {
    name: "Share this workspace",
  })
  const disabled = alternative.getByRole("button", { name: "Publish" })

  for (const action of [link, button, disabled]) {
    await expect(action).toHaveAttribute("data-size", "md")
    await expect(action).toHaveAttribute("data-density", "default")
    await expect(action).toHaveAttribute("data-slot", "button")
    await expect(action).not.toHaveClass(/\bds-page-header__action\b/)
    await expect(action).toHaveCSS("height", "36px")
  }

  const comparisons = await Promise.all(
    [link, button].map((action) =>
      action.evaluate((element) => {
        const styleSignature = (target: Element) => {
          const style = getComputedStyle(target)

          return {
            backgroundColor: style.backgroundColor,
            borderBottomWidth: style.borderBottomWidth,
            borderLeftWidth: style.borderLeftWidth,
            borderRadius: style.borderRadius,
            borderRightWidth: style.borderRightWidth,
            borderTopWidth: style.borderTopWidth,
            boxShadow: style.boxShadow,
            color: style.color,
            display: style.display,
            fontFamily: style.fontFamily,
            fontSize: style.fontSize,
            fontWeight: style.fontWeight,
            height: style.height,
            lineHeight: style.lineHeight,
            paddingInlineEnd: style.paddingInlineEnd,
            paddingInlineStart: style.paddingInlineStart,
            whiteSpace: style.whiteSpace,
          }
        }

        const host = document.createElement("div")
        const clone = element.cloneNode(true) as HTMLElement
        host.style.cssText =
          "display:flex;position:fixed;inset:auto auto 100% 100%;pointer-events:none;"
        host.append(clone)
        document.body.append(host)

        const comparison = {
          inside: styleSignature(element),
          outside: styleSignature(clone),
        }

        host.remove()
        return comparison
      })
    )
  )

  for (const comparison of comparisons) {
    expect(comparison.inside).toEqual(comparison.outside)
  }

  const [linkStyle, buttonStyle] = comparisons.map(({ inside }) => inside)
  expect(linkStyle).toEqual(buttonStyle)
  expect([
    buttonStyle.borderTopWidth,
    buttonStyle.borderRightWidth,
    buttonStyle.borderBottomWidth,
    buttonStyle.borderLeftWidth,
  ]).toEqual(["0px", "0px", "0px", "0px"])
  expect(buttonStyle.boxShadow).not.toBe("none")
  expect(buttonStyle.boxShadow).toContain("inset")

  await link.focus()
  await page.keyboard.press(browserName === "webkit" ? "Alt+Tab" : "Tab")
  await expect(button).toBeFocused()

  const focusedStyle = await button.evaluate((element) => {
    const style = getComputedStyle(element)
    return {
      boxShadow: style.boxShadow,
      outlineStyle: style.outlineStyle,
      outlineWidth: style.outlineWidth,
      outlineOffset: style.outlineOffset,
    }
  })

  expect(focusedStyle.boxShadow).not.toBe(buttonStyle.boxShadow)
  // Secondary uses a single inset outline for its edge and a shadow for the focus ring.
  expect(focusedStyle.outlineStyle).toBe("solid")
  expect(focusedStyle.outlineWidth).toBe("1px")
  expect(focusedStyle.outlineOffset).toBe("-1px")

  await page.keyboard.press(browserName === "webkit" ? "Alt+Tab" : "Tab")
  await expect(disabled).toBeDisabled()
  await expect(disabled).not.toBeFocused()
  await expect(disabled).toHaveCSS("pointer-events", "none")
})
