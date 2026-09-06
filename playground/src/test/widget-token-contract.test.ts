import { describe, expect, it } from "vitest"
import catalog from "../../../tokens/banhaten.tokens.json"

const sources = Object.entries(import.meta.glob<string>("../app/templates/widgets/*.{css,tsx}", {
  eager: true, query: "?raw", import: "default",
})).map(([name, source]) => ({ name, source }))
const tokenNames = new Set<string>()
function collectKeys(value: unknown) {
  if (!value || typeof value !== "object") return
  for (const [key, child] of Object.entries(value)) {
    tokenNames.add(key)
    if (key.includes("/")) tokenNames.add(`--bh-${key.replaceAll("/", "-")}`)
    collectKeys(child)
  }
}
collectKeys(catalog)

describe("widget design-system contract", () => {
  it("uses existing Banhaten tokens with no hardcoded visual values or color blending", () => {
    for (const { name, source } of sources) {
      const references = [...source.matchAll(/var\((--bh-[\w-]+)/g)].map((match) => match[1])
      expect(references.filter((token) => !tokenNames.has(token)), name).toEqual([])
      expect(source, name).not.toMatch(/\b\d+(?:\.\d+)?(?:px|rem|em|ch|deg)\b|#[\da-f]{3,8}\b|color-mix\(|(?:linear|conic)-gradient\(/i)
      expect(source, name).not.toMatch(/(?:fontSize|strokeWidth|radius|barGap|maxBarSize|tickMargin|minTickGap)=\{\d/)
      expect(source, name).not.toMatch(/<button\b/)
      if (name.endsWith("css")) {
        expect(source, name).not.toMatch(/(?:font-size|font-weight|line-height|letter-spacing|stroke-width):\s*-?\d/)
        expect(source, name).not.toMatch(/--bh-bg-(?:accent|success|warning|danger|brand)-/)
      }
    }
  })
})
