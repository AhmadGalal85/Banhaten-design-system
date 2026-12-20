import { describe, expect, test } from "vitest"

import { buildContrastAudit, contrastScenarios } from "../app/color-contrast-audit"

test("all audited pairs pass on their intended surfaces in every theme and mode", () => {
  const results = buildContrastAudit()
  expect(new Set(results.map((row) => row.id)).size).toBe(contrastScenarios.length * 20)
  expect(results.filter((row) => row.id.startsWith("input-placeholder-"))).toHaveLength(80)
  expect(results.filter((row) => row.id.startsWith("button-soft-danger-"))).toHaveLength(120)
  expect(results.filter(({ ratio, threshold }) => !(ratio >= threshold))
    .map(({ id, ratio, threshold }) => ({ id, ratio, threshold }))).toEqual([])
})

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
