import { expect, it } from "vitest"

import { getPageFromHash } from "@/app/navigation"

it("keeps component section anchors on their owning documentation page", () => {
  expect(getPageFromHash("#input-alternatives")).toBe("input")
  expect(getPageFromHash("#button-group-api")).toBe("button-group")
  expect(getPageFromHash("#date-picker-rtl-api")).toBe("date-picker")
})

it("resolves direct aliases and falls back only for unknown hashes", () => {
  expect(getPageFromHash("#inputs")).toBe("input")
  expect(getPageFromHash("#not-a-page-or-section")).toBe("overview")
})

it("routes each template collection and preserves existing template links", () => {
  expect(getPageFromHash("#templates-pages")).toBe("templates-pages")
  expect(getPageFromHash("#templates-flows")).toBe("templates-flows")
  expect(getPageFromHash("#templates-widgets")).toBe("templates-widgets")
  expect(getPageFromHash("#templates")).toBe("templates-pages")
  expect(getPageFromHash("#templates-task-progress-widget")).toBe("templates-pages")
})
