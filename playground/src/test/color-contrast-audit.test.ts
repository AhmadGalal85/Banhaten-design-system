import { describe, expect, test } from "vitest"

import { buildContrastAudit } from "../app/color-contrast-audit"

describe("checkbox contrast audit", () => {
  test("keeps checked indicators above the non-text contrast threshold", () => {
    const results = buildContrastAudit().filter(
      (result) => result.component === "Checkbox"
    )

    expect(results).toHaveLength(40)
    expect(
      results
        .filter((result) => result.ratio < result.threshold)
        .map(({ id, ratio, threshold }) => ({ id, ratio, threshold }))
    ).toEqual([])

    expect(
      results.find((result) => result.id === "checkbox-checked-gray-dark")
    ).toMatchObject({
      background: "rgb(250 250 250)",
      foreground: "rgb(14 14 15)",
      threshold: 3,
    })
    expect(
      results.find((result) => result.id === "checkbox-checked-orange-dark")
    ).toMatchObject({
      background: "rgb(251 146 60)",
      foreground: "rgb(11 17 26)",
      threshold: 3,
    })
  })
})
