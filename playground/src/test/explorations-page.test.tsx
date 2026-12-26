import { render, screen } from "@testing-library/react"
import { expect, it } from "vitest"

import { explorationSections, ExplorationsPage } from "../../showcase/explorations-page"
import { showcaseItems } from "../../showcase/showcase-page"

const items = explorationSections.flatMap((section) => section.items)

it("links to every showcase experiment exactly once, without playground links", () => {
  expect(items.map(item => item.href).sort()).toEqual(showcaseItems.map(item => item.href).sort())
})

it("renders a card for every exploration", () => {
  render(<ExplorationsPage />)
  expect(screen.getByRole("heading", { level: 1, name: "Explorations" })).toBeInTheDocument()
  for (const item of items) {
    expect(document.querySelector(`a[href="${item.href}"][data-exploration]`), item.href).not.toBeNull()
  }
})
