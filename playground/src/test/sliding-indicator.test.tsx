import * as React from "react"
import { act, render, screen } from "@testing-library/react"
import { afterEach, beforeEach, expect, it, vi } from "vitest"

import { useSlidingIndicator } from "../../../registry/hooks/use-sliding-indicator"

let finish: () => void
let reduced = false

beforeEach(() => {
  reduced = false
  vi.stubGlobal("matchMedia", (query: string) => ({ matches: reduced && query.includes("reduce") }))
  // jsdom has neither layout nor animations: each item is 40px wide and the slide lasts until `finish`.
  Element.prototype.getAnimations = vi.fn(() => [
    { effect: { getTiming: () => ({ iterations: 1 }) }, finished: new Promise<void>((resolve) => (finish = resolve)) },
  ]) as never
  vi.spyOn(HTMLElement.prototype, "offsetWidth", "get").mockReturnValue(40)
  vi.spyOn(HTMLElement.prototype, "offsetHeight", "get").mockReturnValue(32)
  vi.spyOn(HTMLElement.prototype, "offsetLeft", "get").mockImplementation(function (this: HTMLElement) {
    return Number(this.dataset.index ?? 0) * 40
  })
})

afterEach(() => {
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
  delete (Element.prototype as Partial<Element>).getAnimations
})

function Group({ value }: { value: number[] }) {
  const ref = useSlidingIndicator<HTMLDivElement>(undefined, { look: "fill", selected: '[aria-pressed="true"]' })
  return (
    <div data-testid="group" ref={ref}>
      {[0, 1, 2].map((index) => (
        <button aria-pressed={value.includes(index)} data-index={index} key={index}>
          {index}
        </button>
      ))}
    </div>
  )
}

const flush = () => act(async () => { await Promise.resolve() })
const ghosts = () => screen.getByTestId("group").querySelectorAll<HTMLElement>(".bh-sliding-indicator")

it("adds nothing until the selection moves", async () => {
  render(<Group value={[0]} />)
  await flush()
  expect(ghosts()).toHaveLength(0)
})

it("slides to the new item, then hands the look over and cleans up", async () => {
  const { rerender } = render(<Group value={[0]} />)
  rerender(<Group value={[2]} />)
  await flush()

  expect(ghosts()).toHaveLength(1)
  expect(ghosts()[0]).toHaveAttribute("aria-hidden", "true")
  expect(ghosts()[0].style.width).toBe("40px")
  const target = screen.getByRole("button", { name: "2" })
  expect(target).toHaveAttribute("data-indicator-moving", "fill")

  finish()
  await flush()
  await flush()
  expect(ghosts()).toHaveLength(0)
  expect(target).not.toHaveAttribute("data-indicator-moving")
  expect(target.style.transitionProperty).toBe("")
})

it("keeps one indicator when the selection changes on the way", async () => {
  const { rerender } = render(<Group value={[0]} />)
  rerender(<Group value={[2]} />)
  await flush()
  rerender(<Group value={[1]} />)
  await flush()
  expect(ghosts()).toHaveLength(1)
  expect(screen.getByRole("button", { name: "2" })).not.toHaveAttribute("data-indicator-moving")
  expect(screen.getByRole("button", { name: "1" })).toHaveAttribute("data-indicator-moving")
})

it("does not slide between several selected items, from none, or with reduced motion", async () => {
  const { rerender } = render(<Group value={[0]} />)
  rerender(<Group value={[0, 1]} />)
  await flush()
  rerender(<Group value={[1]} />)
  await flush()
  rerender(<Group value={[]} />)
  await flush()
  rerender(<Group value={[2]} />)
  await flush()
  expect(ghosts()).toHaveLength(0)

  reduced = true
  rerender(<Group value={[0]} />)
  await flush()
  expect(ghosts()).toHaveLength(0)
})
