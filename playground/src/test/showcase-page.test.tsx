import { render, screen } from "@testing-library/react"
import { expect, it } from "vitest"

import { getPageFromHash, getVisibleNavGroups, primaryNavigation } from "../app/navigation"
import { showcaseItems, showcaseSections, ShowcasePage } from "../../showcase/showcase-page"
import { fullScreenPages } from "../../showcase/routes"

it("shows each full-screen destination once, with its own captured thumbnail", () => {
  const files = import.meta.glob("../../showcase/public/showcase/*.jpg")
  expect(showcaseItems.map(item => item.href).sort()).toEqual(Object.keys(fullScreenPages).sort())
  for (const item of showcaseItems) {
    expect(files).toHaveProperty([`../../showcase/public/showcase/${item.id}.jpg`])
  }
})

it("keeps showcase destinations out of the playground, including internal navigation", () => {
  const pages = getVisibleNavGroups(true).flatMap(group => group.pages)
  expect(pages).not.toContain("blocks")
  expect(primaryNavigation.map(item => item.id)).toContain("blocks")
  for (const hash of ["#showcase", "#explorations", ...showcaseSections.map(s => "#" + s.id), ...Object.keys(fullScreenPages)]) {
    expect(getPageFromHash(hash), hash).toBe("overview")
    expect(pages).not.toContain(hash.slice(1))
  }
})

it("renders a card for every item", () => {
  render(<ShowcasePage />)
  expect(screen.getByRole("heading", { level: 1, name: "Showcase" })).toBeInTheDocument()
  for (const item of showcaseItems) {
    expect(document.querySelector(`a[href="${item.href}"][data-showcase-item="${item.id}"]`), item.href).not.toBeNull()
  }
})
