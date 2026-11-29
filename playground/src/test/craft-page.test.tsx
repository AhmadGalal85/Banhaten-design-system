import { act, fireEvent, render, screen, within } from "@testing-library/react"
import { afterEach, beforeEach, expect, it, vi } from "vitest"

import { alphaOf, freshLength, shadowFacts, statusGeometry, tint, typedLines } from "../craft/build"
import { STORY_BEAT_MS } from "../craft/BuildChapter"
import { sameHeight } from "../craft/ControlsChapter"
import CraftPage, { craftChapters } from "../craft/CraftPage"
import { shadowLayers } from "../craft/ElevationChapter"
import { BEAT_MS } from "../craft/kit"
import { componentName, componentOf } from "../craft/PartsChapter"
import { summarizeSpacing, tokenLabel } from "../craft/xray"

vi.mock("@/components/ui/data-chart", () => ({
  DataChart: ({ label }: { label: string }) => <div role="img" aria-label={label} />,
}))

beforeEach(() => {
  vi.useFakeTimers()
  vi.spyOn(window, "scrollTo").mockImplementation(() => {})
})
afterEach(() => {
  vi.useRealTimers()
  vi.restoreAllMocks()
})

function chapter(id: string) {
  return document.getElementById(`craft-${id}`)!
}

it("shows every chapter with a claim and its own Play button", () => {
  render(<CraftPage />)
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Seven things Banhaten gets right")
  expect(screen.getAllByRole("heading", { level: 2 })).toHaveLength(craftChapters.length)
  for (const { id } of craftChapters) {
    expect(within(chapter(id)).getByRole("button", { name: /^Play the .+ loop$/ })).toHaveAttribute("aria-pressed", "false")
  }
})

it("scrolls to a chapter from the index without changing the hash", () => {
  render(<CraftPage />)
  const before = window.location.hash
  fireEvent.click(within(screen.getByRole("navigation", { name: "Chapters" })).getByRole("button", { name: /Arabic/ }))
  expect(Element.prototype.scrollIntoView).toHaveBeenCalled()
  expect(window.location.hash).toBe(before)
})

it("puts the elevation stage on the chosen surface and adds the comparison card", () => {
  render(<CraftPage />)
  const stage = chapter("elevation").querySelector<HTMLElement>("[data-slot='craft-elevation-stage']")!
  expect(stage).toHaveAttribute("data-surface", "light")
  expect(stage).not.toHaveClass("dark")

  fireEvent.click(within(chapter("elevation")).getByRole("button", { name: "Dark" }))
  expect(stage).toHaveAttribute("data-surface", "dark")
  expect(stage).toHaveClass("dark")

  expect(within(stage).queryByRole("article", { name: "Card with one blurred shadow" })).not.toBeInTheDocument()
  fireEvent.click(within(chapter("elevation")).getByRole("switch", { name: "Compare with one blur" }))
  expect(within(stage).getByRole("article", { name: "Card with one blurred shadow" })).toBeInTheDocument()
  expect(within(stage).getByRole("article", { name: "Card at elevation 04" })).toBeInTheDocument()
})

it("steps a chapter's loop on every beat while Play is on, and stops on Pause", () => {
  render(<CraftPage />)
  const details = chapter("details")
  const zoom = () => details.querySelector<HTMLElement>("[data-slot='craft-lens']")!.dataset.zoom
  expect(zoom()).toBe("6")

  // Nothing moves until someone presses Play.
  act(() => { vi.advanceTimersByTime(BEAT_MS * 2) })
  expect(zoom()).toBe("6")

  fireEvent.click(within(details).getByRole("button", { name: /^Play the/ }))
  act(() => { vi.advanceTimersByTime(BEAT_MS) })
  expect(zoom()).toBe("1")
  act(() => { vi.advanceTimersByTime(BEAT_MS) })
  expect(zoom()).toBe("3")

  fireEvent.click(within(details).getByRole("button", { name: /^Pause the/ }))
  act(() => { vi.advanceTimersByTime(BEAT_MS * 3) })
  expect(zoom()).toBe("3")
})

it("renders the mirror card once per reading direction", () => {
  render(<CraftPage />)
  const sides = chapter("mirror").querySelectorAll<HTMLElement>("[data-slot='craft-mirror-side']")
  expect([...sides].map((side) => `${side.dir}:${side.lang}`)).toEqual(["ltr:en", "rtl:ar"])
  expect(within(sides[0]).getByRole("article", { name: "Annual leave" })).toBeInTheDocument()
  expect(within(sides[1]).getByRole("article", { name: "إجازة سنوية" })).toBeInTheDocument()
})

it("keeps only the light half of the brand split reachable", () => {
  render(<CraftPage />)
  const halves = chapter("brands").querySelectorAll<HTMLElement>("[data-slot='craft-brands-screen']")
  expect(halves).toHaveLength(2)
  expect(halves[0]).not.toHaveAttribute("aria-hidden")
  expect(halves[1]).toHaveAttribute("aria-hidden", "true")
  expect(halves[1]).toHaveClass("dark")

  fireEvent.click(within(chapter("brands")).getByRole("button", { name: "Pink" }))
  for (const half of halves) expect(half).toHaveAttribute("data-theme", "pink")
})

it("names the part under the pointer, but never the frame around the screen", () => {
  render(<CraftPage />)
  const frame = chapter("parts").querySelector<HTMLElement>("[data-slot='craft-parts-frame']")!
  const label = () => frame.querySelector(".bh-craft-parts__box")?.textContent

  fireEvent.pointerMove(frame)
  expect(label()).toBeUndefined()

  fireEvent.pointerMove(within(frame).getByRole("button", { name: "Reserve now" }))
  expect(label()).toMatch(/^Button · button/)

  fireEvent.pointerLeave(frame)
  expect(label()).toBeUndefined()
})

it("counts shadow layers without splitting on the commas inside a color", () => {
  expect(shadowLayers("0px 0px 0px 1px rgb(0 0 0 / 0.06), 0px 1px 1px -0.5px rgba(0, 0, 0, 0.06), inset 0px 1px 0px 0px rgb(255 255 255 / 0)")).toHaveLength(3)
  expect(shadowLayers("")).toEqual([])
})

it("summarizes measured spacing by value and by whether it is on the scale", () => {
  const summary = summarizeSpacing([
    { value: 24, token: "--bh-space-5xl-24" },
    { value: 8, token: "--bh-space-md-8" },
    { value: 24, token: "--bh-space-5xl-24" },
    { value: 7, token: null },
  ])
  expect(summary.total).toBe(4)
  expect(summary.onScale).toBe(3)
  expect(summary.values).toEqual([
    { value: 7, token: null, count: 1 },
    { value: 8, token: "--bh-space-md-8", count: 1 },
    { value: 24, token: "--bh-space-5xl-24", count: 2 },
  ])
  expect(tokenLabel("--bh-space-5xl-24")).toBe("5xl-24")
})

it("names the library component a slot belongs to", () => {
  expect(componentOf("segmented-control-item")).toBe("segmented-control")
  expect(componentOf("card-surface")).toBe("card")
  expect(componentOf("radio-field-label")).toBe("radio-group")
  expect(componentOf("craft-parts-frame")).toBeNull()
  expect(componentOf("not-a-library-part")).toBeNull()
  expect(componentName("segmented-control")).toBe("Segmented control")
})

it("only calls a row aligned when every control measured the same height", () => {
  expect(sameHeight([{ name: "Button", height: 36 }, { name: "Input", height: 36 }])).toBe(true)
  expect(sameHeight([{ name: "Button", height: 36 }, { name: "Input", height: 38 }])).toBe(false)
  expect(sameHeight([])).toBe(false)
})

it("types a build step's line before the part changes", () => {
  render(<CraftPage />)
  const build = chapter("build")
  const stage = build.querySelector<HTMLElement>("[data-slot='craft-build-stage']")!
  const code = () => build.querySelector("[data-slot='craft-build-code']")!.textContent
  expect(stage).toHaveAttribute("data-step", "0")
  expect(within(build).getByRole("status")).toHaveTextContent("Step 1 of 4")

  fireEvent.click(within(build).getByRole("button", { name: /^Play the/ }))
  act(() => { vi.advanceTimersByTime(STORY_BEAT_MS) })
  // The second step is on screen, its new line is still empty, and the part has not moved yet.
  expect(within(build).getByRole("status")).toHaveTextContent("Step 2 of 4")
  expect(code()).not.toContain("border:")
  expect(stage).toHaveAttribute("data-step", "0")

  act(() => { vi.advanceTimersByTime(1000) })
  expect(code()).toContain("border:")
  expect(stage).toHaveAttribute("data-step", "1")
})

it("starts another part's story from its first step", () => {
  render(<CraftPage />)
  const build = chapter("build")
  fireEvent.click(within(build).getByRole("button", { name: "4" }))
  expect(within(build).getByRole("status")).toHaveTextContent("Step 4 of 4")

  fireEvent.click(within(build).getByRole("button", { name: "Badge padding" }))
  expect(build.querySelector("[data-slot='craft-build-stage']")).toHaveAttribute("data-story", "badge")
  expect(within(build).getByRole("status")).toHaveTextContent("Step 1 of 3")
  expect(within(build).getByRole("list", { name: "Checks" })).toBeInTheDocument()
})

it("fills a step's fresh lines in order and keeps the rest whole", () => {
  const code = [{ text: ".badge {" }, { text: "  gap: 4px;", fresh: true }, { text: "  top: 0;", fresh: true }, { text: "}" }]
  expect(freshLength(code)).toBe(20)
  expect(typedLines(code, 0).map((line) => line.text)).toEqual([".badge {", "", "", "}"])
  const midway = typedLines(code, 14)
  expect(midway.map((line) => line.text)).toEqual([".badge {", "  gap: 4px;", "  t", "}"])
  expect(midway.map((line) => line.typing)).toEqual([false, false, true, false])
  expect(typedLines(code, Number.POSITIVE_INFINITY).some((line) => line.typing)).toBe(false)
})

it("tints properties, numbers, variables and comments in a line of CSS", () => {
  expect(tint("  top: calc(80.8% - 8px);  /* sin 38° */").filter((run) => run.kind !== "plain")).toEqual([
    { text: "top", kind: "property" },
    { text: "80.8%", kind: "number" },
    { text: "8px", kind: "number" },
    { text: "/* sin 38° */", kind: "comment" },
  ])
  expect(tint("  border: 3px solid var(--bh-bg-default);").map((run) => run.kind)).toContain("variable")
  expect(tint(".card {")).toEqual([{ text: ".card {", kind: "plain" }])
})

it("places a status dot against its avatar's circle", () => {
  const avatar = { left: 0, top: 0, width: 40, height: 40 }
  const shipped = statusGeometry(avatar, { left: 40 * 0.894 - 8, top: 40 * 0.808 - 8, width: 16, height: 16 })
  expect(shipped.off).toBeLessThan(0.05)
  expect(shipped.angle).toBeCloseTo(38, 0)

  const corner = statusGeometry(avatar, { left: 24, top: 24, width: 16, height: 16 })
  expect(corner.off).toBeCloseTo(3, 0)
  expect(corner.angle).toBeCloseTo(45, 5)
})

it("reads what a resolved shadow really draws", () => {
  expect(alphaOf("rgba(0, 0, 0, 0.06)")).toBe(0.06)
  expect(alphaOf("rgb(0 0 0 / 0.16)")).toBe(0.16)
  expect(alphaOf("rgb(255, 255, 255)")).toBe(1)
  expect(alphaOf("rgba(0, 0, 0, 0)")).toBe(0)

  expect(shadowFacts("none")).toEqual({ outer: 0, lit: 0, reach: 0 })
  expect(shadowFacts("rgba(0, 0, 0, 0.18) 0px 1px 1px -0.5px, rgba(0, 0, 0, 0.18) 0px 6px 6px -3px, rgba(255, 255, 255, 0.06) 0px 1px 0px 0px inset, rgba(255, 255, 255, 0) 0px 0px 0px 1px inset"))
    .toEqual({ outer: 2, lit: 1, reach: 6 })
})
