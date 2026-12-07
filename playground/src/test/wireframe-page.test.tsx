import { render, screen } from "@testing-library/react"
import { expect, it } from "vitest"

import { panelLabels } from "../wireframe/panel"
import WireframePage, { dashes, WIRE_FILM, wireTime } from "../wireframe/WireframePage"

it("shows the panel as one image with its drawing on top", () => {
  render(<WireframePage />)
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Drawn in light, then switched on.")
  const film = document.querySelector("[data-slot='wireframe-film']")!
  expect(film).toHaveAttribute("role", "img")
  expect(film.querySelector("[data-slot='wireframe-panel']")).not.toBeNull()
  expect(film.querySelectorAll("[data-wf-label]")).toHaveLength(panelLabels.length)
  // The outline is always drawn, and every labelled part gets a measurement, plus the panel's own.
  expect(film.querySelectorAll(".bh-wf__line").length).toBeGreaterThanOrEqual(1)
  expect(film.querySelectorAll(".bh-wf__callout")).toHaveLength(panelLabels.length + 1)
})

it("orders the film: draw, then real, then solid", () => {
  expect(WIRE_FILM.draw + WIRE_FILM.drawSpan).toBeLessThanOrEqual(WIRE_FILM.real)
  expect(WIRE_FILM.real + WIRE_FILM.realSpan).toBeLessThanOrEqual(WIRE_FILM.solid)
  expect(WIRE_FILM.solid).toBeLessThan(WIRE_FILM.duration)
  expect(wireTime(0, 700, 100, 1000)).toBe(100)
  expect(wireTime(350, 700, 100, 1000)).toBe(600)
  expect(wireTime(9999, 700, 100, 1000)).toBe(1100)
  expect(wireTime(10, 0, 100, 1000)).toBe(100)
})

it("turns a line of text into dashes that stay inside it", () => {
  const path = dashes(10, 20, 200, 3)
  expect(path).toBe(dashes(10, 20, 200, 3))
  const segments = [...path.matchAll(/M([\d.]+) ([\d.]+)h([\d.]+)/g)].map((match) => ({ start: Number(match[1]), length: Number(match[3]) }))
  expect(segments.length).toBeGreaterThan(2)
  for (const segment of segments) {
    expect(segment.start).toBeGreaterThanOrEqual(10)
    expect(segment.start + segment.length).toBeLessThanOrEqual(210.1)
  }
})
