import { render, screen, waitFor, within } from "@testing-library/react"
import { afterEach, beforeEach, expect, it, vi } from "vitest"

import { BOARD, filmScenes, formatTime } from "../reveal/BlueprintFilm"
import { FILM, limitParts, paints, partDelay, roundedPath, sizeLabel, slotName, slotStart } from "../reveal/blueprint"
import { agentSteps, phonePieces, spotlightPieces, WALL_STAGGER_MS, wallPieces } from "../reveal/GeneratedChapter"
import RevealPage, { revealChapters } from "../reveal/RevealPage"

const generate = vi.hoisted(() => vi.fn((element: Element) => ({ finished: Promise.resolve(), cancel: vi.fn(), element })))

vi.mock("../reveal/vendor/ui-generation.js", () => ({ generate }))
vi.mock("@/components/ui/data-chart", () => ({
  DataChart: ({ label }: { label: string }) => <div role="img" aria-label={label} />,
}))

beforeEach(() => {
  vi.spyOn(window, "scrollTo").mockImplementation(() => {})
})
afterEach(() => {
  vi.restoreAllMocks()
  generate.mockClear()
})

it("shows the film and the generation chapters", async () => {
  render(<RevealPage />)
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Two ways to show the system being built.")
  expect(document.querySelectorAll("[data-slot='craft-chapter']")).toHaveLength(revealChapters.length)
  for (const { id } of revealChapters) expect(document.getElementById(`craft-${id}`)).not.toBeNull()

  const film = document.querySelector<HTMLElement>("[data-slot='reveal-film']")!
  expect(film).toHaveAttribute("data-scene", filmScenes[0].id)
  expect(film.querySelectorAll("[data-bp-root]")).toHaveLength(filmScenes[0].items.length)
  // The drawing arrives once the parts have been measured.
  await waitFor(() => expect(film.querySelectorAll(".bh-film__line").length).toBeGreaterThanOrEqual(filmScenes[0].items.length))
  expect(within(document.getElementById("craft-blueprint")!).getByRole("status")).toHaveTextContent(/lines drawn from 3 live components/)
})

it("puts every showcased component on the page as the real thing", () => {
  render(<RevealPage />)
  expect(document.querySelector("[data-slot='reveal-spotlight']")!.querySelectorAll("section, [data-slot]").length).toBeGreaterThan(0)
  expect(document.querySelectorAll("[data-reveal-piece]")).toHaveLength(wallPieces.length)
  expect(document.querySelector("[data-slot='reveal-screen']")!.firstElementChild!.childElementCount).toBe(1)
  expect(document.querySelectorAll("[data-reveal-photo] img").length).toBeGreaterThanOrEqual(2)
  for (const pieces of [spotlightPieces, wallPieces, phonePieces]) expect(new Set(pieces.map((piece) => piece.id)).size).toBe(pieces.length)
  expect(agentSteps).toHaveLength(4)
  expect(WALL_STAGGER_MS).toBe(260)
})

it("keeps every film scene inside the board", () => {
  // One camera shot per item.
  for (const scene of filmScenes) expect(scene.items).toHaveLength(FILM.slots.length)
  expect(BOARD.width).toBeGreaterThan(BOARD.height)
  // Every item is drawn and turned real before the next shot, and before the page develops.
  FILM.slots.forEach((start, index) => {
    const done = start + FILM.draw + FILM.materialize
    expect(done).toBeLessThanOrEqual(FILM.slots[index + 1] ?? FILM.develop)
    expect(slotStart(index)).toBe(start)
  })
  expect(slotStart(3)).toBeGreaterThan(slotStart(2))
  expect(FILM.develop).toBeLessThan(FILM.cursor)
  expect(FILM.press).toBeLessThan(FILM.duration)
})

it("tells paint from no paint", () => {
  expect(paints("rgba(0, 0, 0, 0)")).toBe(false)
  expect(paints("transparent")).toBe(false)
  expect(paints("rgb(0 0 0 / 0%)")).toBe(false)
  expect(paints("rgb(255, 255, 255)")).toBe(true)
  expect(paints("rgba(10, 10, 10, 0.4)")).toBe(true)
})

it("writes blueprint labels and timings", () => {
  expect(sizeLabel("card", 419.6, 382.2)).toBe("CARD 420 × 382")
  expect(slotName("segmented-control-item", "card")).toBe("segmented control item")
  expect(slotName(undefined, "card")).toBe("card")
  expect(partDelay(0, 5, 1000, 800)).toBe(1000)
  expect(partDelay(4, 5, 1000, 800)).toBe(1800)
  expect(partDelay(0, 1, 1000, 800)).toBe(1000)
  expect(formatTime(4250)).toBe("4.3 s")
  expect(formatTime(-10)).toBe("0.0 s")
})

it("draws rounded outlines from the top-left corner and keeps the largest parts", () => {
  expect(roundedPath({ x: 0, y: 0, width: 100, height: 40, radius: 0 })).toBe("M0 0h100v40h-100z")
  const pill = roundedPath({ x: 10, y: 20, width: 100, height: 40, radius: 999 })
  expect(pill.startsWith("M10 40a20 20 0 0 1 20 -20h60")).toBe(true)

  const parts = [
    { kind: "outline" as const, width: 1, height: 1 },
    { kind: "box" as const, width: 10, height: 10 },
    { kind: "text" as const, width: 80, height: 6 },
    { kind: "box" as const, width: 40, height: 40 },
  ]
  expect(limitParts(parts, 3)).toEqual([parts[0], parts[2], parts[3]])
  expect(limitParts(parts, 10)).toBe(parts)
})
