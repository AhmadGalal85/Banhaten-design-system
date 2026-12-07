import { expect, it } from "vitest"

import { deepest, envelope, fmt, parseShadow } from "../dimensional/measure"
import { subjects } from "../dimensional/subjects"

// As a browser reports the Modal's elevation: colours first, inset layers last.
const modalShadow =
  "rgba(0, 0, 0, 0.06) 0px 1px 1px -0.5px, rgba(0, 0, 0, 0.06) 0px 24px 24px -12px, color(srgb 1 1 1 / 0) 0px 1px 0px 0px inset, rgba(255, 255, 255, 0) 0px 0px 0px 1px inset"

it("reads the outer layers of a computed box-shadow", () => {
  expect(parseShadow("none")).toEqual([])
  expect(parseShadow(modalShadow)).toEqual([
    { blur: 1, spread: -0.5, x: 0, y: 1 },
    { blur: 24, spread: -12, x: 0, y: 24 },
  ])
})

it("works out the room a shadow needs around the box", () => {
  const layers = parseShadow(modalShadow)
  // A shadow that only falls downward needs no room above the box.
  expect(envelope(layers)).toEqual({ bottom: 36, side: 12, top: 0 })
  expect(deepest(layers)).toEqual({ blur: 24, spread: -12, x: 0, y: 24 })
  expect(envelope([])).toBeNull()
})

it("letters numbers at half-pixel precision with a true minus", () => {
  expect(fmt(11.98)).toBe("12")
  expect(fmt(0.5)).toBe("0.5")
  expect(fmt(-12)).toBe("−12")
})

it("has a sheet for each subject, and none can be read before it is laid out", () => {
  expect(subjects.map((subject) => subject.id)).toEqual(["modal", "card", "button"])
  for (const subject of subjects) expect(subject.read(document.createElement("div"))).toBeNull()
})
