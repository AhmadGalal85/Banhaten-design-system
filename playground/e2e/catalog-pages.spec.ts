import { expect, test, type Page } from "@playwright/test"

import { staticPageDefinitions } from "../src/app/page-definitions"

// Lazy pages compile on first visit; on a busy dev server that can take more than
// the default 5s, so the sweep waits longer for the loading status to clear.
const lazyPageTimeout = 20_000

test.describe("catalog route sweep", () => {
  test("renders every page definition without runtime errors", async ({
    page,
  }) => {
    test.setTimeout(360_000)
    const failures: string[] = []

    for (const definition of staticPageDefinitions) {
      await test.step(definition.id, async () => {
        const pageErrors: string[] = []
        const recordPageError = (error: Error) => {
          pageErrors.push(error.message)
        }
        page.on("pageerror", recordPageError)

        try {
          await page.goto(`/${definition.href}`, {
            waitUntil: "domcontentloaded",
          })
          await expect(page).toHaveTitle(
            definition.id.startsWith("templates-")
              ? `${definition.label} – Templates – Banhaten design system`
              : `${definition.label} – Banhaten design system`
          )
          await expect(page.locator("main#main-content")).toBeVisible()
          await expect(
            page.getByRole("status", { name: "Loading playground page" })
          ).toHaveCount(0, { timeout: lazyPageTimeout })
          await expect(
            page.getByRole("status", { name: "Loading component examples" })
          ).toHaveCount(0, { timeout: lazyPageTimeout })
          await waitForRenderedFrame(page)
          expect(pageErrors).toEqual([])
        } catch (error) {
          failures.push(`${definition.id}: ${formatError(error)}`)
        } finally {
          page.off("pageerror", recordPageError)
        }
      })
    }

    expect(failures, "catalog route failures").toEqual([])
  })
})

async function waitForRenderedFrame(page: Page) {
  await page.evaluate(
    () => new Promise<void>((resolve) => {
      requestAnimationFrame(() => requestAnimationFrame(() => resolve()))
    })
  )
}

function formatError(error: unknown) {
  return error instanceof Error ? error.message : String(error)
}
