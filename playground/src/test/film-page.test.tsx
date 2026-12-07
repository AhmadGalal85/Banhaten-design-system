import { render, screen } from "@testing-library/react"
import { expect, it } from "vitest"

import FilmPage, { stamp } from "../film/FilmPage"
import { at, ease, FILM_DURATION, filmScenes, preloadFilm, sceneAt } from "../film/scenes"

it("shows the film as one image with its controls beside it", async () => {
  const { unmount } = render(<FilmPage />)
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(`The system in ${Math.round(FILM_DURATION / 1000)} seconds.`)
  const stage = document.querySelector("[data-slot='film-stage']")!
  expect(stage).toHaveAttribute("role", "img")
  expect(stage).toHaveAttribute("data-scene", filmScenes[0].id)
  expect(screen.getByRole("button", { name: "Replay" })).toBeInTheDocument()
  expect(window.__bhFilm?.duration).toBe(FILM_DURATION)
  // The page starts loading its screens on mount; let that finish before the test environment goes away.
  unmount()
  await preloadFilm()
})

it("cuts from scene to scene on one clock", () => {
  expect(new Set(filmScenes.map((scene) => scene.id)).size).toBe(filmScenes.length)
  expect(FILM_DURATION).toBe(filmScenes.reduce((sum, scene) => sum + scene.length, 0))
  expect(sceneAt(0)).toMatchObject({ index: 0, p: 0, start: 0 })
  const second = sceneAt(filmScenes[0].length + 10)
  expect(second).toMatchObject({ index: 1, p: 10, start: filmScenes[0].length })
  // Past the end, the film holds on its last frame.
  const last = filmScenes.at(-1)!
  expect(sceneAt(FILM_DURATION + 500)).toMatchObject({ index: filmScenes.length - 1, p: last.length })
})

it("eases, steps and stamps", () => {
  expect(ease(0, 100, 200)).toBe(0)
  expect(ease(300, 100, 200)).toBe(1)
  expect(ease(200, 100, 200)).toBeCloseTo(0.875)
  expect(at(["a", "b", "c"], -50, 100)).toBe("a")
  expect(at(["a", "b", "c"], 150, 100)).toBe("b")
  expect(at(["a", "b", "c"], 900, 100)).toBe("c")
  expect(stamp(0)).toBe("0:00")
  expect(stamp(27999)).toBe("0:27")
  expect(stamp(61000)).toBe("1:01")
})
