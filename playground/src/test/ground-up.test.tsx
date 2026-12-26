import { render, screen } from "@testing-library/react"
import { expect, it } from "vitest"

import GroundUpPage from "../../showcase/GroundUpPage"
import { arriving, captionAt, LAST, specimen, stepIds, viewAt, viewsFor, type Model } from "../../showcase/ground-up-model"
import { stepsFor } from "../../showcase/ground-up-steps"

const box = (x: number, y: number, w: number, h: number) => ({ x, y, w, h })
const spaces = [2, 4, 6, 8, 10, 12, 14, 16, 20, 24, 32].map(size => ({ name: `space-${size}`, size }))
const model: Model = {
  facts: {
    sizes: [11, 12, 13, 14, 15, 17, 20], text: 13, fieldText: 14, readingText: 15,
    line: 20, above: 5.5, cap: 9.5, below: 5, spaces, padY: 8, padX: 12, height: 36,
    icon: 20, iconInset: 8, gap: 8, radius: 8, cardRadius: 16, ring: 3,
    fieldGap: 6, groupGap: 16, cardPad: 20, columns: 12, gutter: 24, margin: 32,
  },
  letters: { family: "Inter", weight: "500", cap: 0.73, x: 0.55, width: 2.4, baseline: 15 },
  parts: [], columns: [],
  word: box(1184, 340, 32, 20), icon: box(1156, 340, 20, 20), button: box(1148, 332, 80, 36), save: box(1104, 332, 36, 36),
  day: box(879, 170, 349, 36), seats: box(879, 248, 349, 36), dayLabel: box(879, 144, 349, 20), seatsLabel: box(879, 222, 349, 20),
  card: box(859, 90, 389, 300), page: box(0, 0, 1280, 750), body: box(0, 56, 1280, 694),
}
const names = { typeface: "Inter", arabic: "Noto Sans Arabic", brand: "Pink", brands: 10, screens: 93 }

it("tells the steps in order, each made only from earlier decisions", () => {
  const steps = stepsFor(model.facts, names)
  expect(steps.map(step => step.id)).toEqual(stepIds)
  steps.forEach((step, i) => step.uses.forEach(id => expect(stepIds.indexOf(id), step.id).toBeLessThan(i)))
})

it("shows sums that add up", () => {
  for (const { id, sum } of stepsFor(model.facts, names)) {
    if (sum) expect(sum.parts.reduce((total, [value]) => total + value, 0), id).toBe(sum.total[0])
  }
})

it("rests on every whole step and moves without jumps in between", () => {
  const views = viewsFor(model, { w: 1080, h: 900 })
  views.forEach((view, step) => {
    expect(captionAt(step)).toBe(step)
    expect(viewAt(step, views).z).toBeCloseTo(view.z)
    if (step) expect(arriving(step, step)).toBe(1)
  })
  for (let p = 0; p < LAST; p += 0.01) {
    const zoom = viewAt(p + 0.01, views).z / viewAt(p, views).z
    expect(Math.abs(Math.log(zoom)), `at ${p.toFixed(2)}`).toBeLessThan(0.16)
  }
})

it("stacks the text sizes around the word, which stays where it is", () => {
  const rows = specimen(model)
  expect(rows.map(row => row.size)).toEqual(model.facts.sizes)
  expect(rows.find(row => row.size === 13)?.baseline).toBe(model.word.y + model.letters.baseline)
  expect(rows.map(row => row.baseline)).toEqual(rows.map(row => row.baseline).sort((a, b) => a - b))
})

it("opens with its controls, before anything has been measured", () => {
  render(<GroundUpPage />)
  expect(screen.getByRole("heading", { level: 1, name: "From the ground up" })).toBeTruthy()
  expect(screen.getByRole("link", { name: "Back to Showcase" }).getAttribute("href")).toBe("#showcase-all")
  expect(screen.getByRole("button", { name: "Build it" })).toBeTruthy()
  expect((screen.getByRole("button", { name: "Previous step" }) as HTMLButtonElement).disabled).toBe(true)
})
