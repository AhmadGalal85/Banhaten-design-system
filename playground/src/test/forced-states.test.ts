import { describe, expect, it } from "vitest"

import { forceStateSelector } from "@/pages/shared/forced-states"

describe("forceStateSelector", () => {
  it("swaps each state pseudo-class for its data-force-state attribute", () => {
    expect(forceStateSelector(".x:focus-visible")).toBe('.x[data-force-state="focused"]')
    expect(forceStateSelector("&:hover")).toBe('&[data-force-state="hover"]')
    expect(forceStateSelector("&:active")).toBe('&[data-force-state="pressed"]')
    expect(forceStateSelector(".group\\/button:hover .icon")).toBe(
      '.group\\/button[data-force-state="hover"] .icon'
    )
  })

  it("leaves escaped colons in Tailwind class names alone", () => {
    expect(forceStateSelector(".hover\\:bg-x")).toBeNull()
    expect(forceStateSelector(".focus-visible\\:shadow-\\[var\\(--ring\\)\\]")).toBeNull()
    expect(forceStateSelector(".\\[\\&\\:hover\\]\\:underline")).toBeNull()
  })

  it("skips selectors that are already forced or have no state", () => {
    expect(forceStateSelector('.x[data-force-state="hover"]:hover')).toBeNull()
    expect(forceStateSelector(".x:focus-within")).toBeNull()
  })
})
