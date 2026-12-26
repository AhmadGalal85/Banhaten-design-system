import { act, cleanup, render, screen, waitFor } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"

import { getExample, loadExampleScreen } from "../app/examples/catalog"
import BreakpointsPage, { fitRange } from "../../showcase/BreakpointsPage"
import { arabicText, longText } from "../../showcase/breakpoints-copy"
import { breakpointExamples, copies, dictionary, translate } from "../../showcase/breakpoints-examples"
import { addFinding, columnsOf, rowsOf, shorten, type Finding } from "../../showcase/breakpoints-measure"
import { lanes } from "../../showcase/breakpoints-ruler"

afterEach(cleanup)

const box = (left: number, top: number, width = 100, height = 20) => ({ bottom: top + height, left, right: left + width, top })
const finding = (px: number, extra: Partial<Finding> = {}): Finding => ({
  also: 0, before: "", detail: "", id: `${px}`, kind: "wrap", path: [px], px, title: "wraps", ...extra,
})

describe("measuring", () => {
  it("reads rows from positions, whatever the heights", () => {
    expect(rowsOf([box(0, 0), box(110, 4, 100, 12), box(0, 30)])).toEqual([0, 0, 1])
    expect(columnsOf([0, 0, 1])).toBe(2)
    expect(columnsOf([0, 1, 2])).toBe(1)
  })

  it("keeps one mark for changes of the same kind that land together", () => {
    let list = addFinding([], finding(500))
    list = addFinding(list, finding(496))
    expect(list.map(({ also, px }) => [px, also])).toEqual([[500, 1]])
    list = addFinding(list, finding(495, { kind: "spill" }))
    list = addFinding(list, finding(400))
    expect(list.map((item) => item.px)).toEqual([500, 495, 400])
  })

  it("never merges two layout changes", () => {
    const list = addFinding(addFinding([], finding(640, { kind: "switch" })), finding(639, { kind: "switch" }))
    expect(list).toHaveLength(2)
  })

  it("shortens a label at a word and drops a leading separator", () => {
    expect(shorten("· SEPA transfer")).toBe("SEPA transfer")
    expect(shorten("Lists help you compare places before you book")).toBe("Lists help you compare…")
  })
})

describe("the ruler", () => {
  it("moves marks that would touch down a lane", () => {
    expect(lanes([100, 105, 140])).toEqual([0, 1, 0])
    expect(Math.max(...lanes([1, 2, 3, 4, 5]))).toBe(2)
  })

  it("shows an example at full size when it fits, and scales the whole range when it does not", () => {
    const store = breakpointExamples.find((item) => item.id === "store")!
    expect(fitRange(store, 1600)).toEqual({ max: 1200, scale: 1 })
    expect(fitRange(store, 358).max).toBe(1200)
    expect(fitRange(store, 358).scale).toBeCloseTo(358 / 1200)
  })
})

// Codes, amounts and addresses read the same in both languages.
const unchanged = /^(USDC|EURC|EUR|[\d$€.,%#\sKkMm+:–-]+|[\w.+-]+@[\w.-]+|banha\.to\S*|#?[A-Z]{2,}-[\w-]+)$/

describe.each(breakpointExamples)("$name", (example) => {
  const open = async () => {
    const entry = getExample(example.category, example.screen)
    expect(entry, example.screen).toBeDefined()
    const { Screen } = (await loadExampleScreen(entry!)!) as { Screen: React.ComponentType }
    const view = render(<Screen />)
    await act(async () => {})
    return view.container
  }

  it("is a real example with a usable range and a longer version", () => {
    expect(getExample(example.category, example.screen)).toBeDefined()
    expect(example.min).toBeLessThan(example.max)
    expect(Object.keys(longText[example.id] ?? {}).length).toBeGreaterThan(0)
  })

  it("has every word in Arabic, and only swaps words it really shows", async () => {
    const root = await open()
    const shown = () => {
      const found = new Set<string>()
      // Initials only stand in for a portrait that has not loaded, which is never the case on the page.
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
      while (walker.nextNode()) if (!walker.currentNode.parentElement!.closest("style, script, [data-slot=avatar-fallback]")) found.add(walker.currentNode.nodeValue!.trim())
      for (const node of root.querySelectorAll("[placeholder]")) found.add(node.getAttribute("placeholder")!.trim())
      return found
    }
    const english = shown()
    for (const text of Object.keys(longText[example.id])) expect(english, text).toContain(text)
    const stop = translate(root, dictionary(example, "arabic"))
    const arabic = new Set(Object.values(arabicText))
    const left = [...shown()].filter((text) => /[A-Za-z]/.test(text) && !arabic.has(text) && !unchanged.test(text))
    stop()
    expect(left).toEqual([])
  })
})

it("opens the example in the address, and the first one when it is unknown", async () => {
  const { rerender } = render(<BreakpointsPage hash="#breakpoint-ruler/ticket" />)
  expect(screen.getByRole("link", { name: "Ticket" })).toHaveAttribute("aria-current", "page")
  rerender(<BreakpointsPage hash="#breakpoint-ruler/nothing" />)
  await waitFor(() => expect(screen.getByRole("link", { name: "Project" })).toHaveAttribute("aria-current", "page"))
  expect(copies).toEqual(["default", "long", "arabic"])
})
