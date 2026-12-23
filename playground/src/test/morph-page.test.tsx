import { act, fireEvent, render, screen, within } from "@testing-library/react"
import { expect, it, vi } from "vitest"

import { family } from "../morph/family"
import MorphPage from "../morph/MorphPage"
import ShapeShift from "../morph/ShapeShift"
import {
  backgroundTokens,
  drawnRadius,
  fitScale,
  foldedKey,
  keyInset,
  localBox,
  MORPH,
  partFrame,
  specLine,
  type Part,
} from "../morph/morph"

it("stops playback on direct input and keeps edits when switching shapes", () => {
  vi.useFakeTimers()
  const scroll = vi.spyOn(window, "scrollTo").mockImplementation(() => {})
  try {
    render(<ShapeShift />)
    const dock = within(screen.getByRole("group", { name: "Choose a shape" }))
    fireEvent.click(screen.getByRole("checkbox"))
    expect(screen.getByRole("button", { name: "Play" })).toBeInTheDocument()
    fireEvent.click(dock.getByRole("button", { name: "Scrubber" }))
    fireEvent.change(screen.getByRole("slider"), { target: { value: "73" } })
    fireEvent.click(dock.getByRole("button", { name: "Checkbox" }))
    expect(screen.getByRole("checkbox")).toBeChecked()
    fireEvent.click(dock.getByRole("button", { name: "Scrubber" }))
    act(() => { vi.advanceTimersByTime(3000) })
    expect(screen.getByRole("slider")).toHaveValue("73")
  } finally {
    scroll.mockRestore()
    vi.useRealTimers()
  }
})

const part = (box: Partial<Part>): Part => ({
  background: "rgb(0, 0, 0)",
  height: 24,
  opacity: 1,
  outline: "0px solid transparent",
  radius: 12,
  shadow: "0 0 0 0 transparent",
  width: 40,
  x: 0,
  y: 0,
  ...box,
})

it("shows the first control on stage and every control in the family line", () => {
  render(<MorphPage />)
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("One control, eight shapes.")
  const stage = document.querySelector("[data-slot='morph-stage']")!
  expect(stage.querySelector("[data-slot='morph-specimen']")).toHaveAttribute("data-member", family[0].id)
  // Every part the morph reads is in the real component.
  for (const member of family) {
    const still = document.querySelector(`.bh-morph__member[data-member='${member.id}'] [data-slot='morph-still']`)!
    expect(still.querySelector(member.shell), `${member.id} shell`).not.toBeNull()
    if (member.key) expect(still.querySelector(member.key), `${member.id} key`).not.toBeNull()
    expect(member.frames.length).toBeGreaterThanOrEqual(2)
  }
})

it("sends the stage to the control picked from the family line", () => {
  render(<MorphPage />)
  const picks = screen.getAllByRole("button", { pressed: false })
  fireEvent.click(document.querySelector(".bh-morph__member[data-member='slider'] .bh-morph__pick")!)
  expect(document.querySelector("[data-slot='morph-specimen']")).toHaveAttribute("data-member", "slider")
  expect(document.querySelector(".bh-morph__member[data-member='slider']")).toHaveAttribute("data-current", "true")
  expect(picks.length).toBeGreaterThanOrEqual(family.length - 1)
  // Picking pauses the film.
  expect(screen.getByRole("button", { name: "Play" })).toBeInTheDocument()
})

it("orders the film: leave, travel, then enter", () => {
  expect(MORPH.leave).toBeLessThan(MORPH.travelStart + MORPH.travel)
  expect(MORPH.travelStart + MORPH.travel).toBeLessThanOrEqual(MORPH.duration)
  expect(MORPH.enterStart + MORPH.enter).toBeLessThanOrEqual(MORPH.duration)
})

it("reads boxes in the component's own px", () => {
  expect(localBox({ height: 72, width: 120, x: 160, y: 130 }, { x: 100, y: 100 }, 3)).toEqual({ height: 24, width: 40, x: 20, y: 10 })
  expect(drawnRadius(9999, { height: 24, width: 40 })).toBe(12)
  expect(drawnRadius(4, { height: 16, width: 16 })).toBe(4)
})

it("writes the numbers of a control", () => {
  const shell = part({})
  expect(specLine({ key: part({ height: 18, radius: 9, width: 18, x: 3, y: 3 }), shell })).toBe("40 × 24 · r 12 · inset 3")
  // No key, or a thumb that overhangs its track: no inset.
  expect(specLine({ key: foldedKey(shell), shell })).toBe("40 × 24 · r 12")
  expect(keyInset({ key: part({ y: -6 }), shell })).toBeNull()
  expect(partFrame(shell)).toMatchObject({ borderRadius: "12px", height: "24px", left: "0px", width: "40px" })
})

it("finds the background tokens in a component's classes, resting states first", () => {
  expect(
    backgroundTokens("inline-flex hover:bg-[var(--bh-a-hover)] bg-[var(--bh-a)] data-[state=checked]:bg-[var(--bh-b)] text-[var(--bh-c)]")
  ).toEqual(["--bh-a", "--bh-b", "--bh-a-hover"])
})

it("zooms small controls in more than wide ones", () => {
  const stage = { height: 500, width: 1200 }
  expect(fitScale(stage, { height: 16, width: 16 })).toBe(6)
  expect(fitScale(stage, { height: 24, width: 256 })).toBeCloseTo(2.58, 2)
  expect(fitScale(stage, undefined)).toBe(3)
})
