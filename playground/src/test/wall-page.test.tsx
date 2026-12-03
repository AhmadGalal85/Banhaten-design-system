import { render, screen } from "@testing-library/react"
import { expect, it } from "vitest"

import { loop, revealOrder, typed } from "../wall/kit"
import { clock, wallColumns, wallTileCount } from "../wall/tiles"
import WallPage from "../wall/WallPage"

it("puts every tile on the wall as one image", () => {
  render(<WallPage />)
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("The whole system, alive on one screen.")
  expect(document.querySelectorAll("[data-slot='wall-tile']")).toHaveLength(wallTileCount)
  expect(document.querySelector("[data-slot='wall']")).toHaveAttribute("role", "img")
  const ids = wallColumns.flat().map((tile) => tile.id)
  expect(new Set(ids).size).toBe(ids.length)
})

it("loops, types and orders", () => {
  expect(loop(["a", "b", "c"], 4)).toBe("b")
  expect(typed("Banha", 3)).toBe("Ban")
  expect(typed("Banha", 9)).toBe("Banha")
  expect(typed("Banha", 5 + 14)).toBe("")
  expect(new Set(Array.from({ length: wallTileCount }, (_, index) => revealOrder(index, wallTileCount))).size).toBe(wallTileCount)
  expect(clock(899)).toBe("14:59")
  expect(clock(60)).toBe("1:00")
})
