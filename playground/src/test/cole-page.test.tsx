import { act, render, screen } from "@testing-library/react"
import { afterEach, beforeEach, expect, it, vi } from "vitest"

import { coleCardCount, coleColumns, coleHero, coleKinds } from "../cole/cards"
import ColePage, { coleChapters, coleFilm, coleOrder } from "../cole/ColePage"

beforeEach(() => { vi.useFakeTimers() })
afterEach(() => { vi.useRealTimers() })

const film = () => document.querySelector<HTMLElement>("[data-slot='cole-film']")!
const advanceTo = (id: string) => {
  for (const step of coleFilm) {
    if (film().dataset.step === id) return
    act(() => { vi.advanceTimersByTime(step.ms) })
  }
}

it("puts every card on the wall as one image", () => {
  render(<ColePage />)
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Drawn, filled in, then taken apart.")
  expect(film()).toHaveAttribute("role", "img")
  expect(film().querySelectorAll(".bh-cole__cell")).toHaveLength(coleCardCount)
  expect(document.querySelectorAll("[data-slot='cole-kind']")).toHaveLength(coleKinds.length)
  expect(new Set(Array.from({ length: coleCardCount }, (_, index) => coleOrder(index, coleCardCount))).size).toBe(coleCardCount)
})

it("starts on the blueprint and turns real", () => {
  render(<ColePage />)
  expect(film()).toHaveAttribute("data-step", "paper")
  expect(film()).toHaveAttribute("data-real", "false")
  advanceTo("live")
  expect(film()).toHaveAttribute("data-drawn", "true")
  expect(film()).toHaveAttribute("data-real", "true")
})

it("takes the middle card apart and brings it back as another card", () => {
  render(<ColePage />)
  const hero = () => film().querySelectorAll(".bh-cole__column")[coleHero.column].querySelectorAll(".bh-cole__cell")[coleHero.row]
  expect(hero()).toHaveAttribute("data-cole-card", coleKinds[coleColumns[coleHero.column][coleHero.row][0]].id)

  advanceTo("anatomy")
  const spot = film().querySelector(".bh-cole__spot")!
  expect(film()).toHaveAttribute("data-anatomy", "true")
  expect([...spot.querySelectorAll(".bh-cole__label")].map((label) => label.textContent)).toEqual([...coleKinds[0].slots])

  advanceTo("morph-1")
  expect(film().querySelector(".bh-cole__spot")).toHaveAttribute("data-morphed", "true")
  expect([...film().querySelectorAll(".bh-cole__spot .bh-cole__label")].map((label) => label.textContent)).toEqual([...coleKinds[1].slots])

  advanceTo("hold")
  expect(film().querySelector(".bh-cole__spot")).toBeNull()
  expect(hero()).toHaveAttribute("data-cole-card", coleKinds[coleKinds.length - 1].id)
})

it("jumps to a chapter and pauses there", () => {
  render(<ColePage />)
  act(() => { screen.getByRole("button", { name: "Skeleton" }).click() })
  expect(film()).toHaveAttribute("data-step", "bones")
  expect(film()).toHaveAttribute("data-playing", "false")
  expect(coleChapters.every((chapter) => coleFilm.some((step) => step.chapter === chapter.id))).toBe(true)
})
