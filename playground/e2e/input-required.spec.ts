import { expect, test } from "@playwright/test"

test("exposes the Input isRequired example without native validation", async ({
  page,
}) => {
  await page.goto("/#input")
  await expect(
    page.getByRole("heading", { level: 1, name: "Input" })
  ).toBeVisible()

  const requiredExample = page
    .locator("#input-alternative-label-and-helper")
    .locator('[data-slot="input-root"]')
    .filter({ has: page.locator('[data-slot="input-label-required"]') })
    .first()
  const input = requiredExample.locator('[data-slot="input-control"]')

  await expect(input).toHaveAttribute("aria-required", "true")
  await expect(input).not.toHaveAttribute("required")
  await expect(input).toHaveJSProperty("required", false)
  expect(
    await input.evaluate((control) =>
      (control as HTMLInputElement).checkValidity()
    )
  ).toBe(true)
})
