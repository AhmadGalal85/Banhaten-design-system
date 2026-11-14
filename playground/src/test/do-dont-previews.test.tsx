import { render } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import registry from "../../../registry/index.json"
import { doDontPreviews } from "../pages/shared/do-dont-previews"

type Contract = { doDont?: { id: string }[] }
const components = registry.components as Record<string, Contract>

describe("do and don't previews", () => {
  it("only attach to pairs that exist in a contract", () => {
    for (const key of Object.keys(doDontPreviews)) {
      const [componentId, pairId] = key.split("/")
      const pairs = components[componentId]?.doDont ?? []
      expect(
        pairs.some((pair) => pair.id === pairId),
        `${key} has no matching doDont pair in the ${componentId} contract`
      ).toBe(true)
    }
  })

  it("render something on both sides", () => {
    for (const [key, preview] of Object.entries(doDontPreviews)) {
      for (const side of ["do", "dont"] as const) {
        const { container, unmount } = render(<>{preview[side]}</>)
        expect(container.firstElementChild, `${key} ${side} rendered nothing`).not.toBeNull()
        unmount()
      }
    }
  })
})
