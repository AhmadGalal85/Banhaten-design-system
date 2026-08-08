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
