import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, beforeEach, expect, it, vi } from "vitest"

import HomePage, { LOOK_INTERVAL_MS } from "../landing/HomePage"

vi.mock("@/components/ui/data-chart", () => ({
  DataChart: ({ label }: { label: string }) => <div role="img" aria-label={label} />,
}))

function mockReducedMotion(reduce: boolean) {
  vi.spyOn(window, "matchMedia").mockImplementation((query: string) => ({
    matches: reduce && query.includes("reduce"),
    media: query,
    onchange: null,
    addEventListener: () => {},
    removeEventListener: () => {},
    addListener: () => {},
    removeListener: () => {},
    dispatchEvent: () => false,
  }))
}

beforeEach(() => {
  vi.useFakeTimers()
  vi.spyOn(window, "scrollTo").mockImplementation(() => {})
})
afterEach(() => {
  vi.useRealTimers()
  vi.restoreAllMocks()
})

function stage() {
  return document.querySelector<HTMLElement>("[data-slot='home-stage']")!
}

function lookOf(element: HTMLElement) {
  return [element.dataset.theme, element.dataset.radius, element.dir, element.classList.contains("dark"), element.style.getPropertyValue("--bh-font-family-english")].join("|")
}

it("shows the wordmark, the install command and a way into the playground", () => {
  mockReducedMotion(false)
  render(<HomePage />)
  expect(screen.getByRole("heading", { level: 1, name: "Banhaten" })).toBeInTheDocument()
  expect(screen.getByText("npx banhaten init")).toBeInTheDocument()
  expect(screen.getByRole("button", { name: "Package manager: npm" })).toBeInTheDocument()
  expect(screen.getByRole("link", { name: /^Browse \d+ components$/ })).toHaveAttribute("href", "#button")
  for (const link of screen.getAllByRole("link", { name: "Open the playground" })) expect(link).toHaveAttribute("href", "#overview")
})

it("changes one setting of the stage every beat and stops on Pause", () => {
  mockReducedMotion(false)
  render(<HomePage />)
  const seen = new Set([lookOf(stage())])
  for (let beat = 0; beat < 14; beat += 1) {
    act(() => { vi.advanceTimersByTime(LOOK_INTERVAL_MS) })
    seen.add(lookOf(stage()))
  }
  // A full round of beats never repeats a look.
  expect(seen.size).toBe(15)

  fireEvent.click(screen.getByRole("button", { name: "Pause the showcase" }))
  const paused = lookOf(stage())
  act(() => { vi.advanceTimersByTime(LOOK_INTERVAL_MS * 5) })
  expect(lookOf(stage())).toBe(paused)
  expect(screen.getByRole("button", { name: "Play the showcase" })).toHaveAttribute("aria-pressed", "true")
})

it("keeps its beat under the pointer and holds only while someone types", () => {
  mockReducedMotion(false)
  render(<HomePage />)
  fireEvent.pointerEnter(stage(), { pointerType: "mouse" })
  fireEvent.focus(stage().querySelector("button")!)
  const start = lookOf(stage())
  act(() => { vi.advanceTimersByTime(LOOK_INTERVAL_MS) })
  expect(lookOf(stage())).not.toBe(start)

  fireEvent.focus(stage().querySelector("input:not([type='checkbox'], [type='radio'])")!)
  const before = lookOf(stage())
  act(() => { vi.advanceTimersByTime(LOOK_INTERVAL_MS * 3) })
  expect(lookOf(stage())).toBe(before)
})

it("switches the stage between cards and single components", () => {
  mockReducedMotion(false)
  render(<HomePage />)
  expect(stage().querySelector("[aria-label='Leave balance']")).not.toBeNull()
  fireEvent.click(screen.getByRole("button", { name: "Components" }))
  expect(stage().querySelector("[aria-label='Leave balance']")).toBeNull()
  expect(stage().querySelector("[aria-label='Buttons']")).not.toBeNull()
})

it("starts paused when the system asks for reduced motion", () => {
  mockReducedMotion(true)
  render(<HomePage />)
  const before = lookOf(stage())
  act(() => { vi.advanceTimersByTime(LOOK_INTERVAL_MS * 3) })
  expect(lookOf(stage())).toBe(before)
  expect(screen.getByRole("button", { name: "Play the showcase" })).toBeInTheDocument()
})
